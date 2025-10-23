package com.pilitejeamigurumis.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.any;

import com.pilitejeamigurumis.entities.Categoria;
import com.pilitejeamigurumis.repositories.CategoriaRepository;
import com.pilitejeamigurumis.services.CategoriaServiceImpl;

public class CategoriaServiceImplTest {

    @Mock
    private CategoriaRepository categoriaRepository;

    @InjectMocks
    private CategoriaServiceImpl categoriaService;

    private Categoria categoria;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        categoria = new Categoria(1L, "Amigurumis", "Categoria de prueba");
    }

    @Test
    void findAllTest() {
        when(categoriaRepository.findAll()).thenReturn(List.of(categoria));
        List<Categoria> result = categoriaService.findByAll();
        assertEquals(1, result.size());
        verify(categoriaRepository).findAll();
    }

    @Test
    void findByIdTest() {
        when(categoriaRepository.findById(1L)).thenReturn(Optional.of(categoria));
        Optional<Categoria> result = categoriaService.findById(1L);
        assertTrue(result.isPresent());
        assertEquals("Amigurumis", result.get().getNombre());
        verify(categoriaRepository).findById(1L);
    }

    @Test
    void saveTest() {
        when(categoriaRepository.save(any(Categoria.class))).thenReturn(categoria);
        Categoria saved = categoriaService.save(categoria);
        assertNotNull(saved);
        assertEquals("Amigurumis", saved.getNombre());
        verify(categoriaRepository).save(categoria);
    }

    @Test
    void deleteTest() {
        when(categoriaRepository.findById(1L)).thenReturn(Optional.of(categoria));
        categoriaService.delete(categoria);
        verify(categoriaRepository).delete(categoria);
    }
}
