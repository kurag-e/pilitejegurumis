package com.pilitejeamigurumis.restcontrollers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.services.UsuarioService;

@RestController
@RequestMapping("api/login")
public class LoginRestController {

    @Autowired
    private UsuarioService usuarioService;

    @PostMapping
    public ResponseEntity<?> login(@RequestBody Usuario u) {
        Usuario usuario = usuarioService.login(u.getEmail(), u.getPass());

        if (usuario != null) {
            if (usuario.getRol().equalsIgnoreCase("superadmin") || usuario.getRol().equalsIgnoreCase("admin")) {
                return ResponseEntity.ok(usuario);
            } else {
                return ResponseEntity.status(403).body("Usuario sin permisos de administrador");
            }
        }
        return ResponseEntity.status(401).body("Credenciales incorrectas");
    }
}
