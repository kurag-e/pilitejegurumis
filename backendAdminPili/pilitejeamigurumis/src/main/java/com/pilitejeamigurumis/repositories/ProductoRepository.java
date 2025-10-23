package com.pilitejeamigurumis.repositories;


import org.springframework.data.repository.CrudRepository;
import com.pilitejeamigurumis.entities.Producto;

public interface ProductoRepository extends CrudRepository<Producto, Long> {

}
