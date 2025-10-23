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
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pilitejeamigurumis.entities.Categoria;
import com.pilitejeamigurumis.services.CategoriaService;

@ExtendWith(MockitoExtension.class)
public class CategoriaRestControllerTest {

    @Mock
    private CategoriaService categoriaService;

    private MockMvc mockMvc;
    private final ObjectMapper objectMapper = new ObjectMapper();

    private final List<Categoria> categoriasLista = List.of(
        new Categoria(1L, "Amigurumis JK", "Categoria de JK"),
        new Categoria(2L, "Amigurumis RM", "Categoria de RM")
    );

    @BeforeEach
    void setUp() {
        CategoriaRestController controller = new CategoriaRestController();
        ReflectionTestUtils.setField(controller, "categoriaService", categoriaService);
        this.mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
    }

    @Test
    void verCategoriasTest() throws Exception {
        when(categoriaService.findByAll()).thenReturn(categoriasLista);
        mockMvc.perform(get("/api/categorias")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    void verUnaCategoriaTest() throws Exception {
        when(categoriaService.findById(1L)).thenReturn(Optional.of(categoriasLista.get(0)));
        mockMvc.perform(get("/api/categorias/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    void categoriaNoExisteTest() throws Exception {
        when(categoriaService.findById(999L)).thenReturn(Optional.empty());
        mockMvc.perform(get("/api/categorias/999")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }

    @Test
    void crearCategoriaTest() throws Exception {
        Categoria nueva = new Categoria(null, "Nueva Cat", "Desc Cat");
        when(categoriaService.save(any(Categoria.class))).thenReturn(nueva);
        mockMvc.perform(post("/api/categorias")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(nueva)))
                .andExpect(status().isCreated());
    }
}
