package com.pilitejeamigurumis.service;


import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.any;

import com.pilitejeamigurumis.entities.Producto;
import com.pilitejeamigurumis.repositories.ProductoRepository;
import com.pilitejeamigurumis.services.ProductoServiceImpl;

public class ProductoServiceImplTest {

    @Mock
    private ProductoRepository productoRepository;

    @InjectMocks
    private ProductoServiceImpl productoService;

    private Producto producto;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        producto = new Producto(1L, "Amigurumi", "BT21", 12000, 5, null, "activo", "2025-10-20", null);
    }

    @Test
    void findAllTest() {
        when(productoRepository.findAll()).thenReturn(List.of(producto));
        List<Producto> result = productoService.findByAll();
        assertEquals(1, result.size());
        verify(productoRepository).findAll();
    }

    @Test
    void findByIdTest() {
        when(productoRepository.findById(1L)).thenReturn(Optional.of(producto));
        Optional<Producto> result = productoService.findById(1L);
        assertTrue(result.isPresent());
        assertEquals("Amigurumi", result.get().getNombre());
        verify(productoRepository).findById(1L);
    }

    @Test
    void saveTest() {
        when(productoRepository.save(any(Producto.class))).thenReturn(producto);
        Producto saved = productoService.save(producto);
        assertNotNull(saved);
        assertEquals("Amigurumi", saved.getNombre());
        verify(productoRepository).save(producto);
    }

    @Test
    void deleteTest() {
        when(productoRepository.findById(1L)).thenReturn(Optional.of(producto));
        productoService.delete(producto);
        verify(productoRepository).delete(producto);
    }
}
