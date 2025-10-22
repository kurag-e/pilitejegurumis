package com.pilitejeamigurumis.restcontrollers;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
        return u.<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

@PostMapping
public ResponseEntity<?> crearUsuario(@RequestBody Usuario u) {
    if (u.getNombre() == null || u.getNombre().isBlank()
        || u.getEmail() == null || u.getEmail().isBlank()
        || u.getPass() == null  || u.getPass().isBlank()
        || u.getRol() == null   || u.getRol().isBlank()
        || u.getEstado() == null|| u.getEstado().isBlank()) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body("Faltan campos obligatorios (incluye pass).");
    }
    return ResponseEntity.status(HttpStatus.CREATED).body(usuarioService.save(u));
}


    @PutMapping("/{id}")
    public ResponseEntity<?> modificarUsuario(@PathVariable Long id, @RequestBody Usuario u) {
        Optional<Usuario> uOpt = usuarioService.findById(id);
        if (uOpt.isEmpty()) return ResponseEntity.notFound().build();

        Usuario usuario = uOpt.get();

        if (u.getNombre() != null) usuario.setNombre(u.getNombre());
        if (u.getEmail()  != null) usuario.setEmail(u.getEmail());
        if (u.getPass()   != null && !u.getPass().isBlank()) usuario.setPass(u.getPass());
        if (u.getRol()    != null) usuario.setRol(u.getRol());
        if (u.getEstado() != null) usuario.setEstado(u.getEstado());
        if (u.getFechaCreacion() != null) usuario.setFechaCreacion(u.getFechaCreacion());
        if (u.getRegion() != null) usuario.setRegion(u.getRegion());
        if (u.getComuna() != null) usuario.setComuna(u.getComuna());
        if (u.getDireccion() != null) usuario.setDireccion(u.getDireccion());

        return ResponseEntity.ok(usuarioService.save(usuario));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarUsuario(@PathVariable Long id) {
        Usuario u = new Usuario();
        u.setId(id);
        Optional<Usuario> uOpt = usuarioService.delete(u);
        return uOpt.<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
