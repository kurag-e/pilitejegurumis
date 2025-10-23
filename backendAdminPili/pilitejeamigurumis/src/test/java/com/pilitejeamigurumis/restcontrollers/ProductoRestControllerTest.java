package com.pilitejeamigurumis.restcontrollers;

import com.pilitejeamigurumis.entities.Producto;
import com.pilitejeamigurumis.services.ProductoService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import java.util.List;
import java.util.Optional;
import static org.mockito.Mockito.when;
import static org.mockito.ArgumentMatchers.any;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(classes = com.pilitejeamigurumis.PilitejeAmigurumisApplication.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class ProductoRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private ProductoService productoService;

    private final List<Producto> productos = List.of(
        new Producto(1L, "Amigurumi JK", "BT21", 12000, 5, null, "activo", "2025-10-20", null),
        new Producto(2L, "Amigurumi RM", "BT21", 15000, 3, null, "activo", "2025-10-20", null)
    );

    @Test
    void verProductosTest() throws Exception {
        when(productoService.findByAll()).thenReturn(productos);
        mockMvc.perform(get("/api/productos")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    void verUnProductoTest() throws Exception {
        when(productoService.findById(1L)).thenReturn(Optional.of(productos.get(0)));
        mockMvc.perform(get("/api/productos/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    void productoNoExisteTest() throws Exception {
        when(productoService.findById(999L)).thenReturn(Optional.empty());
        mockMvc.perform(get("/api/productos/999")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }

    @Test
    void crearProductoTest() throws Exception {
        Producto nuevo = new Producto(null, "Amigurumi Hobi", "BTS", 15000, 2, null, "activo", "2025-10-21", null);
        when(productoService.save(any(Producto.class))).thenReturn(nuevo);
        mockMvc.perform(post("/api/productos")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(nuevo)))
                .andExpect(status().isCreated());
    }
}

