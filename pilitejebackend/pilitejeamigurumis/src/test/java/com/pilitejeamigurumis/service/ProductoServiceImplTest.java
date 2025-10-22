package com.pilitejeamigurumis.service;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;

import com.pilitejeamigurumis.entities.Producto;
import com.pilitejeamigurumis.repositories.ProductoRepository;
import com.pilitejeamigurumis.services.ProductoServiceImpl;

class ProductoServiceImplTest {

    @Mock
    private ProductoRepository productoRepository;

    @InjectMocks
    private ProductoServiceImpl productoService;

    private Producto prod;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        prod = new Producto();
        prod.setId(1L);
        prod.setNombre("Amigurumi");
        prod.setDescripcion("BT21");
        prod.setPrecio(12000);
        prod.setStock(5);
        prod.setStockCritico(2);
        prod.setImagen(null);
        prod.setFechaCreacion("2025-10-20");
        prod.setCategoria(null);
    }

    @Test
    void findAllTest() {
        when(productoRepository.findAll()).thenReturn(List.of(prod));

        List<Producto> result = productoService.findByAll();

        assertEquals(1, result.size());
        assertEquals("Amigurumi", result.get(0).getNombre());
        verify(productoRepository).findAll();
    }

    @Test
    void findByIdTest() {
        when(productoRepository.findById(1L)).thenReturn(Optional.of(prod));

        Optional<Producto> result = productoService.findById(1L);

        assertTrue(result.isPresent());
        assertEquals("Amigurumi", result.get().getNombre());
        verify(productoRepository).findById(1L);
    }

    @Test
    void saveTest() {
        when(productoRepository.save(any(Producto.class))).thenReturn(prod);

        Producto saved = productoService.save(prod);

        assertNotNull(saved);
        assertEquals("Amigurumi", saved.getNombre());
        verify(productoRepository).save(prod);
    }

    @Test
    void deleteTest() {
        when(productoRepository.findById(1L)).thenReturn(Optional.of(prod));

        productoService.delete(prod);

        verify(productoRepository).delete(prod);
    }
}
