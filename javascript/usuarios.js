document.addEventListener("DOMContentLoaded", () => {
  const CONT = document.getElementById("usuarios-lista");
  const KEY = "usuarios";
  const KEY_DEL = "usuarios_deleted"; // runs en mayus ocultos
  const filtroTipo = document.getElementById("filtroTipo"); // opcional

  // soporta estar dentro o fuera de admin
  const DATA_URL = location.pathname.includes("/admin/")
    ? "../data/usuarios.json"
    : "data/usuarios.json";

  let usuarios = [];

  init();

  async function init() {
    const base = await cargarDesdeJSON(DATA_URL);
    const local = cargarDesdeLocal();
    const deletedSet = cargarEliminados();
    usuarios = fusionarPorRun(base, local, deletedSet);
    render(usuarios);

    // filtro por tipo si es q existe
    if (filtroTipo) {
      filtroTipo.addEventListener("change", () => {
        const tipo = filtroTipo.value || "";
        const filtrados = tipo
          ? usuarios.filter(u => (u.tipoUsuario || "") === tipo)
          : usuarios;
        render(filtrados);
      });
    }

    // delegar a botón eliminar
    CONT.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action='del']");
      if (!btn) return;
      const run = decodeURIComponent(btn.getAttribute("data-run") || "").toUpperCase();
      if (!run) return;
      eliminarUsuario(run);
    });
  }

  // carga y merge
  async function cargarDesdeJSON(url) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } catch (e) {
      console.warn("No se pudo cargar usuarios.json, sigo con LocalStorage:", e);
      return [];
    }
  }
  function cargarDesdeLocal() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  }
  function cargarEliminados() {
    try {
      return new Set(JSON.parse(localStorage.getItem(KEY_DEL) || "[]"));
    } catch {
      return new Set();
    }
  }
  function guardarEliminados(set) {
    localStorage.setItem(KEY_DEL, JSON.stringify(Array.from(set)));
  }

  function fusionarPorRun(base, local, deletedSet = new Set()) {
    const map = new Map();
    // primero base
    for (const u of base) {
      const k = (u?.run || "").toUpperCase();
      if (k && !deletedSet.has(k)) map.set(k, u);
    }
    // luego local (pisa a base)
    for (const u of local) {
      const k = (u?.run || "").toUpperCase();
      if (k && !deletedSet.has(k)) map.set(k, u);
    }
    return Array.from(map.values()).sort((a, b) => {
      const apA = (a.apellidos || "").toLowerCase();
      const apB = (b.apellidos || "").toLowerCase();
      return apA.localeCompare(apB, "es");
    });
  }

function badgeColor(tipo) {
  switch (tipo) {
    case "Administrador": return "badge-admin";   // rojo
    case "Vendedor": return "badge-vendedor";       // verde
    case "Cliente": return "badge-cliente";        // azul
    default: return "badge-secondary";             // gris
  }
}


  // render con acciones
  function render(arr) {
    if (!arr || arr.length === 0) {
      CONT.innerHTML = `<p class="text-muted">No hay usuarios registrados.</p>`;
      return;
    }

    let html = `
      <table class="table table-light table-striped align-middle">
        <thead class="table-light">
          <tr>
            <th>RUN</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Tipo</th>
            <th>Región</th>
            <th>Comuna</th>
            <th>Dirección</th>
            <th class="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
    `;

    for (const u of arr) {
      const run = (u.run || "").toUpperCase();
      html += `
        <tr>
          <td>${safe(run)}</td>
          <td>${safe(u.nombre)} ${safe(u.apellidos)}</td>
          <td>${safe(u.correo)}</td>
          <td><span class="badge ${badgeColor(u.tipoUsuario)}">${safe(u.tipoUsuario || "")}</span></td>
          <td>${safe(u.region || "")}</td>
          <td>${safe(u.comuna || "")}</td>
          <td>${safe(u.direccion || "")}</td>
          <td class="text-center">
            ${
              run
                ? `
                  <a class="btn btn-sm btn-outline-primary me-1"
                     href="6editarusuario.html?run=${encodeURIComponent(run)}">
                    Editar
                  </a>
                  <button type="button" class="btn btn-sm btn-outline-danger"
                          data-action="del" data-run="${encodeURIComponent(run)}">
                    Eliminar
                  </button>
                `
                : `<span class="text-muted">—</span>`
            }
          </td>
        </tr>
      `;
    }

    html += `</tbody></table>`;
    CONT.innerHTML = html;
  }

  // eliminar
  function eliminarUsuario(runUpper) {
    if (!runUpper) return;
    if (!confirm("¿Eliminar este usuario? Esta acción no se puede deshacer.")) return;

    // quitar del localstorage
    const arrLocal = cargarDesdeLocal().filter(
      u => (u.run || "").toUpperCase() !== runUpper
    );
    localStorage.setItem(KEY, JSON.stringify(arrLocal));

    // marcar como eliminado para ocultar los que provienen del json base
    const deleted = cargarEliminados();
    deleted.add(runUpper);
    guardarEliminados(deleted);

    // reconstruir lista y refrescar manteniendo filtros si existen
    (async () => {
      const base = await cargarDesdeJSON(DATA_URL);
      const local = cargarDesdeLocal();
      const deletedSet = cargarEliminados();
      usuarios = fusionarPorRun(base, local, deletedSet);

      if (filtroTipo && filtroTipo.value) {
        const tipo = filtroTipo.value;
        render(usuarios.filter(u => (u.tipoUsuario || "") === tipo));
      } else {
        render(usuarios);
      }
    })();
  }

  // safe helper
  function safe(v) {
    return (v ?? "").toString().replace(/[<>&"]/g, s => ({
      "<": "&lt;", ">": "&gt;", "&": "&amp;"
    })[s]);
  }
});
