package com.pilitejeamigurumis.restcontrollers;

import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.repositories.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import static org.mockito.Mockito.*;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import static org.hamcrest.Matchers.*;

@ExtendWith(MockitoExtension.class)
class LoginRestControllerTest {

  @Mock
  private UsuarioRepository repo;

  private MockMvc mockMvc;

  @BeforeEach
  void setUp() {
    LoginRestController controller = new LoginRestController(repo);
    this.mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
  }

  @Test
  void loginExitosoTest() throws Exception {
    Usuario u = new Usuario();
    u.setId(1L);
    u.setNombre("Ana");
    u.setEmail("ana@gmail.com");
    u.setPass("1234");
    u.setRol("ADMIN");
    u.setEstado("ACTIVO");

    when(repo.findAll()).thenReturn(List.of(u));

    String body = """
      {"email":"ana@gmail.com","pass":"1234"}
    """;

    mockMvc.perform(post("/api/login")
            .contentType(MediaType.APPLICATION_JSON)
            .content(body))
        .andExpect(status().isOk())
        .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
        .andExpect(jsonPath("$.id", is(1)))
        .andExpect(jsonPath("$.email", is("ana@gmail.com")))
        .andExpect(jsonPath("$.rol", is("ADMIN")));
  }

  @Test
  void loginFallidoTest() throws Exception {
    Usuario u = new Usuario();
    u.setId(1L);
    u.setNombre("Ana");
    u.setEmail("ana@gmail.com");
    u.setPass("1234");
    u.setRol("ADMIN");
    u.setEstado("ACTIVO");

    when(repo.findAll()).thenReturn(List.of(u));

    String body = """
      {"email":"ana@gmail.com","pass":"mala"}
    """;

    mockMvc.perform(post("/api/login")
            .contentType(MediaType.APPLICATION_JSON)
            .content(body))
        .andExpect(status().isUnauthorized());
  }

  @Test
  void loginUsuarioInactivoTest() throws Exception {
    Usuario u = new Usuario();
    u.setId(1L);
    u.setNombre("Ana");
    u.setEmail("ana@gmail.com");
    u.setPass("1234");
    u.setRol("ADMIN");
    u.setEstado("INACTIVO");

    when(repo.findAll()).thenReturn(List.of(u));

    String body = """
      {"email":"ana@gmail.com","pass":"1234"}
    """;

    mockMvc.perform(post("/api/login")
            .contentType(MediaType.APPLICATION_JSON)
            .content(body))
        .andExpect(status().isForbidden());
  }
}
