document.addEventListener("DOMContentLoaded", () => {
  const CONT = document.getElementById("productos-lista");
  const KEY = "productos";
  const KEY_DEL = "productos_deleted"; // códigos/ids ocultos
  const filtroCategoria = document.getElementById("filtroCategoria");
  const buscar = document.getElementById("buscarProducto");

  const DATA_URL = location.pathname.includes("/admin/")
    ? "../data/productos.json"
    : "data/productos.json";

  let productos = [];

  init();

  async function init() {
    console.log("Cargando desde:", DATA_URL);
    const base = await cargarDesdeJSON(DATA_URL);
    const local = cargarDesdeLocal();
    const deletedSet = cargarEliminados();

    productos = fusionarPorId(base, local, deletedSet);
    llenarCategorias(productos);
    render(productos);

    filtroCategoria?.addEventListener("change", aplicarFiltros);
    buscar?.addEventListener("input", aplicarFiltros);

    // delegar a botón eliminar
    CONT.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action='del']");
      if (!btn) return;
      const code = decodeURIComponent(btn.getAttribute("data-code") || "");
      if (!code) return;
      eliminarProducto(code);
    });
  }

  function aplicarFiltros() {
    const cat = filtroCategoria?.value || "";
    const q = (buscar?.value || "").toLowerCase().trim();
    let arr = [...productos];

    if (cat) arr = arr.filter((p) => (p.categoria || "") === cat);
    if (q) {
      arr = arr.filter((p) =>
        [p.nombre, p.codigo, p.categoria]
          .map((v) => (v || "").toString().toLowerCase())
          .some((t) => t.includes(q))
      );
    }
    render(arr);
  }

  // data helpers
  async function cargarDesdeJSON(url) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status + " al cargar " + url);
      return await r.json();
    } catch (e) {
      console.error("Error cargando JSON:", e);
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
  function keyOf(p) {
    return p?.id || p?.codigo;
  }
  function fusionarPorId(base, local, deletedSet = new Set()) {
    const map = new Map();
    for (const p of base) {
      const k = keyOf(p);
      if (k && !deletedSet.has(k)) map.set(k, p);
    }
    for (const p of local) {
      const k = keyOf(p);
      if (k && !deletedSet.has(k)) map.set(k, p); // Local pisa archivo
    }
    return Array.from(map.values()).sort((a, b) =>
      (a?.nombre || "").localeCompare(b?.nombre || "", "es")
    );
  }

  // ui helpers
  function llenarCategorias(arr) {
    if (!filtroCategoria) return;
    // reinicia dejando opción todas
    filtroCategoria.innerHTML = `<option value="">Todas las categorías</option>`;
    const set = new Set(arr.map((p) => p.categoria).filter(Boolean));
    const opts = Array.from(set)
      .sort((a, b) => a.localeCompare(b, "es"))
      .map((c) => `<option value="${safe(c)}">${safe(c)}</option>`)
      .join("");
    filtroCategoria.insertAdjacentHTML("beforeend", opts);
  }

  function badgeClaseCategoria(cat) {
    switch ((cat || "").toLowerCase()) {
      case "bt21":  return "badge-bt21";
      case "idols": return "badge-idols";
      case "otros": return "badge-otros";
      default:      return "bg-secondary";
    }
  }


  function render(arr) {
    if (!CONT) return;
    if (!arr || arr.length === 0) {
      CONT.innerHTML = `<p class="text-muted">No hay productos registrados.</p>`;
      return;
    }

    let html = `
      <table class="table table-light table-striped align-middle">
        <thead class="table-light">
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th class="text-end">Precio</th>
            <th class="text-end">Stock</th>
            <th>Categoría</th>
            <th>Imagen</th>
            <th class="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
    `;

    for (const p of arr) {
      const codigo = (p?.codigo ?? "").toString();
      const nombre = p?.nombre || "";
      const precio = Number(p?.precio ?? 0);
      const stock = Number(p?.stock ?? 0);
      const img = p?.imagen || "";

      html += `
        <tr>
          <td>${safe(codigo)}</td>
          <td>${safe(nombre)}</td>
          <td>${safe(p?.descripcion || "")}</td>
          <td class="text-end">$ ${
            Number.isFinite(precio) ? precio.toLocaleString("es-CL") : "0"
          }</td>
          <td class="text-end">${Number.isFinite(stock) ? stock : 0}</td>
          <td><span class="badge ${badgeClaseCategoria(p?.categoria)}">${safe(p?.categoria || "")}</span></td>
          <td>
            ${
              img
                ? `<img src="${safe(img)}" alt="${safe(nombre)}" style="width:60px;height:auto;">`
                : `<span class="text-muted">Sin imagen</span>`
            }
          </td>
          <td class="text-center">
            ${
              codigo
                ? `
                  <a class="btn btn-sm btn-outline-primary me-1"
                     href="7editarproducto.html?codigo=${encodeURIComponent(codigo)}">Editar</a>
                  <button type="button" class="btn btn-sm btn-outline-danger"
                          data-action="del" data-code="${encodeURIComponent(codigo)}">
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

  function eliminarProducto(codigo) {
    if (!codigo) return;
    if (!confirm("¿Eliminar este producto? Esta acción no se puede deshacer.")) return;

    // quitar arreglo local
    const arrLocal = cargarDesdeLocal().filter((p) => (p.codigo || p.id) !== codigo);
    localStorage.setItem(KEY, JSON.stringify(arrLocal));

    // marcar como eliminado para ocultar los del json base
    const deleted = cargarEliminados();
    deleted.add(codigo);
    guardarEliminados(deleted);

    // reconstruir y refrescar manteniendo filtros
    (async () => {
      const base = await cargarDesdeJSON(DATA_URL);
      const local = cargarDesdeLocal();
      const deletedSet = cargarEliminados();
      productos = fusionarPorId(base, local, deletedSet);
      aplicarFiltros();
    })();
  }

  function safe(v) {
    return (v ?? "").toString().replace(/[<>&"]/g, (s) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[s]));
  }
});
