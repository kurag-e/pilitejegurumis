package com.pilitejeamigurumis.restcontrollers;

import java.util.Optional;
import java.util.stream.StreamSupport;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.repositories.UsuarioRepository;
import com.pilitejeamigurumis.restcontrollers.dto.LoginRequest;

@RestController
@RequestMapping("/api")
public class LoginRestController {

  private final UsuarioRepository repo;
  public LoginRestController(UsuarioRepository repo) { this.repo = repo; }

  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody LoginRequest req) {
    if (req == null || req.email() == null || req.pass() == null) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
          .body("Credenciales incorrectas");
    }
    // busca x email
    Optional<Usuario> opt = StreamSupport.stream(repo.findAll().spliterator(), false)
        .filter(u -> req.email().equalsIgnoreCase(u.getEmail()))
        .findFirst();

    if (opt.isEmpty() || !req.pass().equals(opt.get().getPass())) {
      // credenciales invalidas 401
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
          .body("Credenciales incorrectas");
    }

    Usuario u = opt.get();
    if (!"ACTIVO".equalsIgnoreCase(u.getEstado())) {
      // usuario inactivo 403
      return ResponseEntity.status(HttpStatus.FORBIDDEN)
          .body("Usuario inactivo");
    }

    // devuelve un payload sin la contraseña
    record Resp(Long id, String nombre, String email, String rol) {}
    Resp resp = new Resp(u.getId(), u.getNombre(), u.getEmail(), u.getRol());
    return ResponseEntity.ok(resp);
  }
}
