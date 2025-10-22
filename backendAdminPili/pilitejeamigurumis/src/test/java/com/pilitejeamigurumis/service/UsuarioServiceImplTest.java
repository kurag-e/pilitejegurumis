package com.pilitejeamigurumis.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.any;

import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.repositories.UsuarioRepository;
import com.pilitejeamigurumis.services.UsuarioServiceImpl;

public class UsuarioServiceImplTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @InjectMocks
    private UsuarioServiceImpl usuarioService;

    private Usuario usuario;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        usuario = new Usuario(1L, "Admin", "admin@gmail.com", "pass123", "SUPERADMIN", "ACTIVO", "2025-10-21");
    }

    @Test
    void findAllTest() {
        when(usuarioRepository.findAll()).thenReturn(List.of(usuario));
        List<Usuario> result = usuarioService.findByAll();
        assertEquals(1, result.size());
        verify(usuarioRepository).findAll();
    }

    @Test
    void findByIdTest() {
        when(usuarioRepository.findById(1L)).thenReturn(Optional.of(usuario));
        Optional<Usuario> result = usuarioService.findById(1L);
        assertTrue(result.isPresent());
        assertEquals("Admin", result.get().getNombre());
        verify(usuarioRepository).findById(1L);
    }

    @Test
    void saveTest() {
        when(usuarioRepository.save(any(Usuario.class))).thenReturn(usuario);
        Usuario saved = usuarioService.save(usuario);
        assertNotNull(saved);
        assertEquals("Admin", saved.getNombre());
        verify(usuarioRepository).save(usuario);
    }

    @Test
    void deleteTest() {
        when(usuarioRepository.findById(1L)).thenReturn(Optional.of(usuario));
        usuarioService.delete(usuario);
        verify(usuarioRepository).delete(usuario);
    }

    @Test
    void loginExitosoTest() {
        when(usuarioRepository.findAll()).thenReturn(List.of(usuario));
        Usuario u = usuarioService.login("admin@gmail.com", "pass123");
        assertNotNull(u);
        assertEquals("Admin", u.getNombre());
    }

    @Test
    void loginFallidoTest() {
        when(usuarioRepository.findAll()).thenReturn(List.of(usuario));
        Usuario u = usuarioService.login("no@existe.com", "pass");
        assertNull(u);
    }
}
