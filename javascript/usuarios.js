document.addEventListener("DOMContentLoaded", () => {
  fetch("../data/users.json")  // ajusta la ruta
    .then(res => res.json())
    .then(usuarios => renderUsuarios(usuarios))
    .catch(err => {
      console.error("Error cargando usuarios:", err);
      document.getElementById("usuarios-lista").innerHTML =
        `<p class="text-danger">No se pudieron cargar los usuarios.</p>`;
    });
});

function renderUsuarios(usuarios) {
  const cont = document.getElementById("usuarios-lista");
  if (!usuarios.length) {
    cont.innerHTML = `<p class="text-muted">No hay usuarios registrados.</p>`;
    return;
  }

  let html = `
    <table class="table table-dark table-striped">
      <thead>
        <tr>
          <th>RUN</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Tipo</th>
          <th>Región</th>
          <th>Comuna</th>
          <th>Dirección</th>
        </tr>
      </thead>
      <tbody>
  `;

  usuarios.forEach(u => {
    html += `
      <tr>
        <td>${u.run}</td>
        <td>${u.nombre} ${u.apellidos}</td>
        <td>${u.correo}</td>
        <td>${u.tipoUsuario}</td>
        <td>${u.region}</td>
        <td>${u.comuna}</td>
        <td>${u.direccion}</td>
      </tr>
    `;
  });

  html += "</tbody></table>";
  cont.innerHTML = html;
}
