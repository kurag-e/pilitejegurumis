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
import com.pilitejeamigurumis.entities.Usuario;
import com.pilitejeamigurumis.services.UsuarioServiceImpl;
import com.pilitejeamigurumis.repositories.UsuarioRepository;

@ExtendWith(MockitoExtension.class)
class UsuarioRestControllerTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    private UsuarioServiceImpl usuarioService;

    private MockMvc mockMvc;
    private final ObjectMapper mapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        usuarioService = new UsuarioServiceImpl();
        ReflectionTestUtils.setField(usuarioService, "usuarioRepository", usuarioRepository);
        UsuarioRestController controller = new UsuarioRestController();
        ReflectionTestUtils.setField(controller, "usuarioService", usuarioService);
        this.mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
    }

    @Test
    void verUsuarios_ok() throws Exception {
        Usuario u = new Usuario();
        u.setId(1L);
        u.setNombre("Admin");
        u.setEmail("admin@piliteje.com");
        u.setPass("secret");
        u.setRol("SUPERADMIN");
        u.setEstado("ACTIVO");
        u.setFechaCreacion("2025-10-21");
        u.setRegion("Metropolitana");
        u.setComuna("Santiago");
        u.setDireccion("Calle 123");

        when(usuarioService.findByAll()).thenReturn(List.of(u));

        mockMvc.perform(get("/api/usuarios"))
               .andExpect(status().isOk())
               .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON));
    }

    @Test
    void verUsuario_porId_ok() throws Exception {
        Usuario u = new Usuario();
        u.setId(7L);
        u.setNombre("Ana");
        u.setEmail("ana@piliteje.com");
        u.setPass("secret");
        u.setRol("CLIENTE");
        u.setEstado("ACTIVO");
        u.setFechaCreacion("2025-10-21");

        when(usuarioService.findById(7L)).thenReturn(Optional.of(u));

        mockMvc.perform(get("/api/usuarios/7"))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$.id").value(7L))
               .andExpect(jsonPath("$.nombre").value("Ana"));
    }

    @Test
    void verUsuario_noExiste_404() throws Exception {
        when(usuarioService.findById(999L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/usuarios/999"))
               .andExpect(status().isNotFound());
    }

    @Test
    void crearUsuario_created() throws Exception {
        Usuario entrada = new Usuario();
        entrada.setNombre("Cliente1");
        entrada.setEmail("cliente1@piliteje.com");
        entrada.setPass("pass123");
        entrada.setRol("CLIENTE");
        entrada.setEstado("ACTIVO");
        entrada.setFechaCreacion("2025-10-19");
        entrada.setRegion("Valparaíso");
        entrada.setComuna("Viña del Mar");
        entrada.setDireccion("Av. Siempre Viva 742");

        Usuario creado = new Usuario();
        creado.setId(2L);
        creado.setNombre("Cliente1");
        creado.setEmail("cliente1@piliteje.com");
        creado.setPass("pass123");
        creado.setRol("CLIENTE");
        creado.setEstado("ACTIVO");
        creado.setFechaCreacion("2025-10-19");
        creado.setRegion("Valparaíso");
        creado.setComuna("Viña del Mar");
        creado.setDireccion("Av. Siempre Viva 742");

        when(usuarioService.save(any(Usuario.class))).thenReturn(creado);

        mockMvc.perform(post("/api/usuarios")
                .contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(entrada)))
               .andExpect(status().isCreated())
               .andExpect(jsonPath("$.id").value(2L));
    }
}
