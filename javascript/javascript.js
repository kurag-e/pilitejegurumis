function toggleMenu() {
    var links = document.querySelector('.nav-links');
    links.classList.toggle('show');
}

// Datos de ejemplo
const usuarios = [
    {
        run: "19011022K",
        nombre: "Juan",
        apellidos: "Pérez González",
        correo: "juan@duoc.cl",
        fechaNacimiento: "1990-05-12",
        rol: "Administrador",
        region: "Metropolitana",
        comuna: "Santiago",
        direccion: "Av. Libertador 123"
    },
    {
        run: "20123456K",
        nombre: "Ana",
        apellidos: "Gómez Rivas",
        correo: "ana@gmail.com",
        fechaNacimiento: "1988-03-22",
        rol: "Vendedor",
        region: "Valparaíso",
        comuna: "Viña del Mar",
        direccion: "Calle 5 Norte 456"
    },
    {
        run: "18234567K",
        nombre: "Luis",
        apellidos: "Torres Silva",
        correo: "luis@profesor.duoc.cl",
        fechaNacimiento: "1995-07-30",
        rol: "Cliente",
        region: "Biobío",
        comuna: "Concepción",
        direccion: "Av. Los Carrera 789"
    },
    {
        run: "20345678K",
        nombre: "María",
        apellidos: "López Díaz",
        correo: "maria@duoc.cl",
        fechaNacimiento: "1992-11-15",
        rol: "Vendedor",
        region: "Araucanía",
        comuna: "Temuco",
        direccion: "Calle Bulnes 321"
    },
    {
        run: "17456789K",
        nombre: "Pedro",
        apellidos: "Ruiz Herrera",
        correo: "pedro@gmail.com",
        fechaNacimiento: "1985-01-08",
        rol: "Cliente",
        region: "Antofagasta",
        comuna: "Antofagasta",
        direccion: "Av. Brasil 654"
    },
    {
        run: "18567890K",
        nombre: "Sofía",
        apellidos: "Martínez Soto",
        correo: "sofia@duoc.cl",
        fechaNacimiento: "1998-09-25",
        rol: "Administrador",
        region: "Metropolitana",
        comuna: "Puente Alto",
        direccion: "Calle El Peñón 100"
    },
    {
        run: "19678901K",
        nombre: "Carlos",
        apellidos: "Fernández Pino",
        correo: "carlos@profesor.duoc.cl",
        fechaNacimiento: "1993-06-17",
        rol: "Vendedor",
        region: "Valparaíso",
        comuna: "Valparaíso",
        direccion: "Calle Prat 200"
    },
    {
        run: "20789012K",
        nombre: "Valentina",
        apellidos: "Ramírez Fuentes",
        correo: "valentina@gmail.com",
        fechaNacimiento: "1997-12-03",
        rol: "Cliente",
        region: "Biobío",
        comuna: "Los Ángeles",
        direccion: "Av. Alemania 350"
    },
    {
        run: "21890123K",
        nombre: "Diego",
        apellidos: "Castro Mena",
        correo: "diego@duoc.cl",
        fechaNacimiento: "1991-04-21",
        rol: "Administrador",
        region: "Araucanía",
        comuna: "Padre Las Casas",
        direccion: "Calle Lautaro 77"
    },
    {
        run: "22901234K",
        nombre: "Camila",
        apellidos: "Vega Morales",
        correo: "camila@profesor.duoc.cl",
        fechaNacimiento: "1996-08-14",
        rol: "Vendedor",
        region: "Antofagasta",
        comuna: "Calama",
        direccion: "Av. Granaderos 500"
    }
];

function mostrarUsuarios(filtro = "Todos los usuarios") {
    const contenedor = document.getElementById('usuarios-lista');
    let filtrados = usuarios;
    if (filtro === "Administrador") {
        filtrados = usuarios.filter(u => u.rol === "Administrador");
    } else if (filtro === "Vendedor") {
        filtrados = usuarios.filter(u => u.rol === "Vendedor");
    } else if (filtro === "Cliente") {
        filtrados = usuarios.filter(u => u.rol === "Cliente");
    }

    let tabla = `<table class="table table-striped align-middle">
        <thead>
            <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody>`;

    filtrados.forEach(usuario => {
        tabla += `<tr>
            <td>${usuario.nombre} ${usuario.apellidos}</td>
            <td>${usuario.correo}</td>
            <td>${usuario.rol}</td>
            <td>
                <a href="4editarusuario.html?run=${encodeURIComponent(usuario.run)}" 
                   class="btn btn-sm btn-outline-primary">
                   Editar
                </a>
            </td>
        </tr>`;
    });

    tabla += `</tbody></table>`;
    contenedor.innerHTML = tabla;
}


document.addEventListener('DOMContentLoaded', function() {
    const select = document.querySelector('.form-select');
    if (select) {
        mostrarUsuarios(select.value);
        select.addEventListener('change', function() {
            mostrarUsuarios(this.value);
        });
    }
});

const productos = [
    {
        codigo: "P001",
        nombre: "Laptop HP",
        descripcion: "Laptop de 15 pulgadas, Intel i5",
        precio: 599990,
        stock: 10,
        stockCritico: 2,
        categoria: "Tecnología",
        imagen: ""
    },
    {
        codigo: "P002",
        nombre: "Polera Algodón",
        descripcion: "Polera blanca 100% algodón",
        precio: 7990,
        stock: 50,
        stockCritico: 5,
        categoria: "Ropa",
        imagen: ""
    },
    {
        codigo: "P003",
        nombre: "Smartphone Samsung",
        descripcion: "Galaxy S23, 128GB",
        precio: 499990,
        stock: 5,
        stockCritico: 1,
        categoria: "Tecnología",
        imagen: ""
    }
    // ...agrega más productos según tu sistema...
];

function mostrarProductos() {
    const contenedor = document.getElementById('productos-lista');
    if (!contenedor) return;
    let tabla = `<table class="table table-striped align-middle">
        <thead>
            <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Stock Crítico</th>
                <th>Categoría</th>
                <th>Imagen</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody>`;
    productos.forEach(producto => {
        tabla += `<tr${producto.stockCritico && producto.stock <= producto.stockCritico ? ' class="table-danger"' : ''}>
            <td>${producto.codigo}</td>
            <td>${producto.nombre}</td>
            <td>${producto.descripcion || ''}</td>
            <td>$${producto.precio.toLocaleString()}</td>
            <td>${producto.stock}</td>
            <td>${producto.stockCritico || ''}${producto.stockCritico && producto.stock <= producto.stockCritico ? ' <span class="badge bg-danger">Crítico</span>' : ''}</td>
            <td>${producto.categoria}</td>
            <td>${producto.imagen ? `<img src="${producto.imagen}" alt="Imagen" style="width:40px;height:40px;object-fit:cover;">` : ''}</td>
            <td>
                <a href="5editarproducto.html?edit=${producto.codigo}" class="btn btn-sm btn-outline-primary">Editar</a>
            </td>
        </tr>`;
    });
    tabla += `</tbody></table>`;
    contenedor.innerHTML = tabla;
}

document.addEventListener('DOMContentLoaded', mostrarProductos);