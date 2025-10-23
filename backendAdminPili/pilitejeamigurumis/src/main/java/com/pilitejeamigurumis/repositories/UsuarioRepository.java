package com.pilitejeamigurumis.repositories;

import org.springframework.data.repository.CrudRepository;
import com.pilitejeamigurumis.entities.Usuario;

public interface UsuarioRepository extends CrudRepository<Usuario, Long> {

}
