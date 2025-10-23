package com.pilitejeamigurumis.restcontrollers;

import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.services.UsuarioService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.mockito.Mockito.when;
import static org.mockito.ArgumentMatchers.anyString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(classes = com.pilitejeamigurumis.PilitejeAmigurumisApplication.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class LoginRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private UsuarioService usuarioService;

    @Test
    void loginExitosoTest() throws Exception {
        Usuario mock = new Usuario(1L, "Admin", "adminpili@gmail.com", "olaola", "superadmin", "activo", null);
        when(usuarioService.login(anyString(), anyString())).thenReturn(mock);

        Usuario request = new Usuario();
        request.setEmail("adminpili@gmail.com");
        request.setPass("olaola");

        mockMvc.perform(post("/api/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }

    @Test
    void loginFallidoTest() throws Exception {
        when(usuarioService.login(anyString(), anyString())).thenReturn(null);

        Usuario request = new Usuario();
        request.setEmail("fake@fake.com");
        request.setPass("wrong");

        mockMvc.perform(post("/api/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized());
    }
}
