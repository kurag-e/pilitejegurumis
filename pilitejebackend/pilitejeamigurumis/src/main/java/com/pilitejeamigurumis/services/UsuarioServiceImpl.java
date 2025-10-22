package com.pilitejeamigurumis.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.repositories.UsuarioRepository;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Override
    @Transactional(readOnly = true)
    public List<Usuario> findByAll() {
        return (List<Usuario>) usuarioRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Usuario> findById(Long id) {
        return usuarioRepository.findById(id);
    }

    @Override
    @Transactional
    public Usuario save(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    @Override
    @Transactional
    public Optional<Usuario> delete(Usuario usuario) {
        Optional<Usuario> u = usuarioRepository.findById(usuario.getId());
        u.ifPresent(usuarioRepository::delete);
        return u;
    }

    @Override
    @Transactional(readOnly = true)
    public Usuario login(String email, String pass) {
        List<Usuario> usuarios = (List<Usuario>) usuarioRepository.findAll();
        for (Usuario u : usuarios) {
            if (u.getEmail().equals(email) && u.getPass().equals(pass)) {
                return u;
            }
        }
        return null;
    }
}
