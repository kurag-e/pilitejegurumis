package com.pilitejeamigurumis.restcontrollers;

import com.pilitejeamigurumis.entities.Categoria;
import com.pilitejeamigurumis.services.CategoriaService;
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
public class CategoriaRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private CategoriaService categoriaService;

    private final List<Categoria> categoriasLista = List.of(
        new Categoria(1L, "Amigurumis JK", "Categoria de JK"),
        new Categoria(2L, "Amigurumis RM", "Categoria de RM")
    );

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
