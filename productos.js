let url='http://localhost:3000/productos';
fetch(url)
  .then(response => response.json())
  .then(data => mostrarData(data))
  .catch(error => console.log(error))

const mostrarData = (data) => {
    let cont = "";
    data.forEach(prod => {
        cont += `
        <div class="col">
          <div class="card h-100 text-center shadow-sm border-2" style="border-color:#ffd1d8;">
            <img src="${prod.foto}" class="card-img-top" alt="${prod.nombre}">
            <div class="card-body">
              <h5 class="card-title">${prod.nombre}</h5>
              <p class="card-text">$${prod.precio}</p>
              <a href="detalle.html?nombre=${encodeURIComponent(prod.nombre)}&foto=${encodeURIComponent(prod.foto)}&precio=${encodeURIComponent(prod.precio)}&descripcion=${encodeURIComponent(prod.descripcion)}" 
                 class="btn btn-primary" style="background-color:#c9e6f5; border-color:#c9e6f5; color:black;">Ver Detalles</a>
              <button class="btn btn-outline-success mt-2" onclick="agregarAlCarrito(${prod.id})">Agregar al Carrito</button>
            </div>
          </div>
        </div>`;
    });
    document.querySelector('.row').innerHTML = cont;
}

function agregarAlCarrito(idProducto) {

    fetch(`http://localhost:3000/productos/${idProducto}`)
        .then(res => res.json())
        .then(prod => {
            fetch('http://localhost:3000/carrito', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(prod)
            })
            .then(res => res.json())
            .then(() => alert(`${prod.nombre} agregado al carrito!`))
            .catch(err => console.log(err))
        })
        .catch(err => console.log(err))
}
