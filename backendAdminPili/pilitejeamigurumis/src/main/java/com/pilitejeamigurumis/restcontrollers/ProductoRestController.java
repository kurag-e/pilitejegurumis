package com.pilitejeamigurumis.restcontrollers;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.pilitejeamigurumis.entities.Producto;
import com.pilitejeamigurumis.services.ProductoService;

@RestController
@RequestMapping("api/productos")
public class ProductoRestController {

    @Autowired
    private ProductoService productoService;

    @GetMapping
    public List<Producto> verProductos() {
        return productoService.findByAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> verProducto(@PathVariable Long id) {
        Optional<Producto> p = productoService.findById(id);
        if (p.isPresent()) {
            return ResponseEntity.ok(p.orElseThrow());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Producto> crearProducto(@RequestBody Producto p) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productoService.save(p));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> modificarProducto(@PathVariable Long id, @RequestBody Producto p) {
        Optional<Producto> pOpt = productoService.findById(id);
        if (pOpt.isPresent()) {
            Producto prod = pOpt.get();
            prod.setNombre(p.getNombre());
            prod.setDescripcion(p.getDescripcion());
            prod.setPrecio(p.getPrecio());
            prod.setStock(p.getStock());
            prod.setCategoria(p.getCategoria());
            prod.setEstado(p.getEstado());
            prod.setImagen(p.getImagen());
            prod.setFechaCreacion(p.getFechaCreacion());
            return ResponseEntity.ok(productoService.save(prod));
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarProducto(@PathVariable Long id) {
        Producto p = new Producto();
        p.setId(id);
        Optional<Producto> pOpt = productoService.delete(p);
        if (pOpt.isPresent()) {
            return ResponseEntity.ok(pOpt.orElseThrow());
        }
        return ResponseEntity.notFound().build();
    }
}
