package com.pilitejeamigurumis.restcontrollers;

import static org.mockito.Mockito.when;
import static org.mockito.ArgumentMatchers.any;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.junit.jupiter.api.Assertions.fail;

import java.util.List;
import java.util.Optional;
import java.util.ArrayList;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.services.UsuarioService;
import com.pilitejeamigurumis.PilitejeAmigurumisApplication;

@SpringBootTest(classes = PilitejeAmigurumisApplication.class)
@AutoConfigureMockMvc
public class UsuarioRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private UsuarioService usuarioService;

    private List<Usuario> usuariosLista = new ArrayList<>();

    @Test
    public void verUsuariosTest() throws Exception {
        usuariosLista.add(new Usuario(1L, "Admin", "adminpili@gmail.com", "olaola", "SUPERADMIN", "ACTIVO", "2025-10-21"));
        when(usuarioService.findByAll()).thenReturn(usuariosLista);
        mockMvc.perform(get("/api/usuarios").contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    public void verUnUsuarioTest() {
        Usuario u = new Usuario(1L, "Admin", "adminpili@gmail.com", "olaola", "SUPERADMIN", "ACTIVO", "2025-10-21");
        try {
            when(usuarioService.findById(1L)).thenReturn(Optional.of(u));
            mockMvc.perform(get("/api/usuarios/1").contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());
        } catch (Exception e) {
            fail("Error: " + e.getMessage());
        }
    }

    @Test
    public void usuarioNoExisteTest() throws Exception {
        when(usuarioService.findById(999L)).thenReturn(Optional.empty());
        mockMvc.perform(get("/api/usuarios/999").contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }

    @Test
    public void crearUsuarioTest() throws Exception {
        Usuario u = new Usuario(null, "Cliente1", "cliente1@piliteje.com", "pass123", "CLIENTE", "ACTIVO", "2025-10-19");
        Usuario u2 = new Usuario(2L, "Clientepop", "clientepop@piliteje.com", "ola123", "CLIENTE", "ACTIVO", "2025-10-21");
        when(usuarioService.save(any(Usuario.class))).thenReturn(u2);
        mockMvc.perform(post("/api/usuarios").contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(u))).andExpect(status().isCreated());
    }
}
