package com.pilitejeamigurumis.service;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;

import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.repositories.UsuarioRepository;
import com.pilitejeamigurumis.services.UsuarioServiceImpl;

class UsuarioServiceImplTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @InjectMocks
    private UsuarioServiceImpl usuarioService;

    private Usuario usuario;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);

        usuario = new Usuario();
        usuario.setId(1L);
        usuario.setNombre("Admin");
        usuario.setEmail("admin@gmail.com");
        usuario.setPass("pass123");
        usuario.setRol("SUPERADMIN");
        usuario.setEstado("ACTIVO");
        usuario.setFechaCreacion("2025-10-21");
        usuario.setRegion("Región Metropolitana");
        usuario.setComuna("Santiago");
        usuario.setDireccion("Calle Falsa 123");
    }

    @Test
    void findAllTest() {
        when(usuarioRepository.findAll()).thenReturn(List.of(usuario));

        List<Usuario> result = usuarioService.findByAll();

        assertEquals(1, result.size());
        assertEquals("Admin", result.get(0).getNombre());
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

        Optional<Usuario> eliminado = usuarioService.delete(usuario);

        assertTrue(eliminado.isPresent());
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
