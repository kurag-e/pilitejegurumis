package com.pilitejeamigurumis.entities;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "usuario")
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length=50, nullable=false)
    private String nombre;

    @Column(name="email", length=191, nullable=false, unique=true)
    private String email;

    @JsonProperty("pass")
    @Column(name="pass", length=100, nullable=false)
    private String pass;

    @Column(length=20, nullable=false)
    private String rol;

    @Column(length=20, nullable=false)
    private String estado;

    @Column(name="fecha_creacion", length=20)
    private String fechaCreacion;

    @Column(length=80)
    private String region;

    @Column(length=80)
    private String comuna;

    @Column(length=150)
    private String direccion;

    public Usuario() {}

    // getters/setters...
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    @JsonProperty("pass")
    public String getPass() { return pass; }

    @JsonProperty("pass")
    public void setPass(String pass) { this.pass = pass; }

    public String getRol() { return rol; }
    public void setRol(String rol) { this.rol = rol; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }

    public String getFechaCreacion() { return fechaCreacion; }
    public void setFechaCreacion(String fechaCreacion) { this.fechaCreacion = fechaCreacion; }

    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }

    public String getComuna() { return comuna; }
    public void setComuna(String comuna) { this.comuna = comuna; }

    public String getDireccion() { return direccion; }
    public void setDireccion(String direccion) { this.direccion = direccion; }
}
