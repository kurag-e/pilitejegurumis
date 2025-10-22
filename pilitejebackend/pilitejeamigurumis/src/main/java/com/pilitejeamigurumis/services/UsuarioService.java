package com.pilitejeamigurumis.services;

import java.util.List;
import java.util.Optional;

import com.pilitejeamigurumis.entities.Usuario;

public interface UsuarioService {
    List<Usuario> findByAll();
    Optional<Usuario> findById(Long id);
    Usuario save(Usuario usuario);
    Optional<Usuario> delete(Usuario usuario);
    Usuario login(String email, String pass); 
}
