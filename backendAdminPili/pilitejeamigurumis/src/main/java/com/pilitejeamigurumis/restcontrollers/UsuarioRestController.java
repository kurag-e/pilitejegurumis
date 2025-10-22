package com.pilitejeamigurumis.restcontrollers;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.services.UsuarioService;

@RestController
@RequestMapping("api/usuarios")
public class UsuarioRestController {

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping
    public List<Usuario> verUsuarios() {
        return usuarioService.findByAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> verUsuario(@PathVariable Long id) {
        Optional<Usuario> u = usuarioService.findById(id);
        if (u.isPresent()) {
            return ResponseEntity.ok(u.orElseThrow());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Usuario> crearUsuario(@RequestBody Usuario u) {
        return ResponseEntity.status(HttpStatus.CREATED).body(usuarioService.save(u));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> modificarUsuario(@PathVariable Long id, @RequestBody Usuario u) {
        Optional<Usuario> uOpt = usuarioService.findById(id);
        if (uOpt.isPresent()) {
            Usuario usuario = uOpt.get();
            usuario.setNombre(u.getNombre());
            usuario.setEmail(u.getEmail());
            usuario.setPass(u.getPass());
            usuario.setRol(u.getRol());
            usuario.setEstado(u.getEstado());
            usuario.setFechaCreacion(u.getFechaCreacion());
            return ResponseEntity.ok(usuarioService.save(usuario));
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarUsuario(@PathVariable Long id) {
        Usuario u = new Usuario();
        u.setId(id);
        Optional<Usuario> uOpt = usuarioService.delete(u);
        if (uOpt.isPresent()) {
            return ResponseEntity.ok(uOpt.orElseThrow());
        }
        return ResponseEntity.notFound().build();
    }
}
