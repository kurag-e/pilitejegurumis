package com.pilitejeamigurumis.restcontrollers;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.Mock;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pilitejeamigurumis.entities.Producto;
import com.pilitejeamigurumis.services.ProductoService;

@ExtendWith(MockitoExtension.class)
class ProductoRestControllerTest {

    @Mock
    private ProductoService productoService;

    private MockMvc mockMvc;
    private final ObjectMapper mapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        ProductoRestController controller = new ProductoRestController();
        ReflectionTestUtils.setField(controller, "productoService", productoService);
        this.mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
    }

    @Test
    void verProductos_ok() throws Exception {
        Producto p1 = new Producto();
        p1.setId(1L);
        p1.setNombre("Amigurumi JK");
        p1.setDescripcion("BT21");
        p1.setPrecio(12000);
        p1.setStock(5);
        p1.setEstado("ACTIVO");
        p1.setFechaCreacion("2025-10-20");
        p1.setStockCritico(2);

        Producto p2 = new Producto();
        p2.setId(2L);
        p2.setNombre("Amigurumi RM");
        p2.setDescripcion("BT21");
        p2.setPrecio(15000);
        p2.setStock(3);
        p2.setEstado("ACTIVO");
        p2.setFechaCreacion("2025-10-20");
        p2.setStockCritico(1);

        when(productoService.findByAll()).thenReturn(List.of(p1, p2));

        mockMvc.perform(get("/api/productos"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON));
    }

    @Test
    void verProducto_porId_ok() throws Exception {
        Producto p = new Producto();
        p.setId(10L);
        p.setNombre("Amigurumi Hobi");
        p.setDescripcion("BTS");
        p.setPrecio(15000);
        p.setStock(2);
        p.setEstado("ACTIVO");
        p.setFechaCreacion("2025-10-21");
        p.setStockCritico(1);

        when(productoService.findById(10L)).thenReturn(Optional.of(p));

        mockMvc.perform(get("/api/productos/10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(10L))
                .andExpect(jsonPath("$.nombre").value("Amigurumi Hobi"));
    }

    @Test
    void verProducto_noExiste_404() throws Exception {
        when(productoService.findById(999L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/productos/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void crearProducto_created() throws Exception {
        Producto entrada = new Producto();
        entrada.setNombre("Amigurumi Hobi");
        entrada.setDescripcion("BTS");
        entrada.setPrecio(15000);
        entrada.setStock(2);
        entrada.setEstado("ACTIVO");
        entrada.setFechaCreacion("2025-10-21");
        entrada.setStockCritico(1);

        Producto creado = new Producto();
        creado.setId(3L);
        creado.setNombre("Amigurumi Hobi");
        creado.setDescripcion("BTS");
        creado.setPrecio(15000);
        creado.setStock(2);
        creado.setEstado("ACTIVO");
        creado.setFechaCreacion("2025-10-21");
        creado.setStockCritico(1);

        when(productoService.save(any(Producto.class))).thenReturn(creado);

        mockMvc.perform(post("/api/productos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(entrada)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(3L))
                .andExpect(jsonPath("$.nombre").value("Amigurumi Hobi"));
    }
}
