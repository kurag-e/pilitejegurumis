document.addEventListener('DOMContentLoaded', () => {
  const GRID   = document.getElementById('gridProductos');
  const BUSCAR = document.getElementById('buscar');
  const SELCAT = document.getElementById('filtroCategoria');

  if (!GRID) {
    console.warn('[productoscliente.js] Falta #gridProductos en el DOM');
    return;
  }
  const hasBuscar = !!BUSCAR;
  const hasCat    = !!SELCAT;

  const CANDIDATES = ['../data/productos.json', 'data/productos.json'];
  let productos = [];
  let filtrados = [];

  init();

  async function init() {
    try {
      const data = await fetchFirstWorking(CANDIDATES);
      console.log('[productoscliente.js] Productos cargados:', data.length);
      productos = data;
      // va a ser útil para otras páginas muejej
      window.PRODUCTS_MAP = new Map(productos.map(p => [String(p.id), p]));

      if (hasCat) poblarCategorias(productos);
      filtrados = [...productos];
      render(filtrados);

      if (hasBuscar) BUSCAR.addEventListener('input', aplicarFiltros);
      if (hasCat)    SELCAT.addEventListener('change', aplicarFiltros);
    } catch (e) {
      console.error('[productoscliente.js] No se pudieron cargar productos:', e);
      GRID.innerHTML = `<div class="col-12"><p class="text-danger text-center">No se pudieron cargar los productos.</p></div>`;
    }
  }

  function aplicarFiltros() {
    const q   = hasBuscar ? (BUSCAR.value || '').toLowerCase().trim() : '';
    const cat = hasCat ? (SELCAT.value || '') : '';

    filtrados = productos.filter(p => {
      const enCat = cat ? (p.categoria || '') === cat : true;
      if (!enCat) return false;

      if (!q) return true;
      return [p.nombre, p.codigo, p.categoria]
        .map(v => (v || '').toString().toLowerCase())
        .some(t => t.includes(q));
    });

    render(filtrados);
  }

  function poblarCategorias(arr) {
    if (!SELCAT) return;
    SELCAT.innerHTML = `<option value="">Todas</option>`;
    const set = new Set(arr.map(p => p.categoria).filter(Boolean));
    const opciones = Array.from(set)
      .sort((a, b) => a.localeCompare(b, 'es'))
      .map(c => `<option value="${esc(c)}">${esc(c)}</option>`)
      .join('');
    SELCAT.insertAdjacentHTML('beforeend', opciones);
  }

  function render(arr) {
    if (!arr.length) {
      GRID.innerHTML = `<div class="col-12"><p class="text-center text-muted">No hay productos.</p></div>`;
      return;
    }

    GRID.innerHTML = arr.map(p => `
      <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex">
        <div class="card w-100">
          <img src="${esc(p.imagen)}" class="card-img-top" alt="${esc(p.nombre)}">
          <div class="card-body d-flex flex-column text-center">
            <h5 class="card-title mb-1">${esc(p.nombre)}</h5>
            <small class="text-muted mb-2">${esc(p.categoria || '')}</small>
            <p class="mb-3"><strong>$ ${formatCLP(p.precio)}</strong></p>

            <div class="d-flex flex-column gap-2 mt-auto">
              <a href="detalle.html?id=${esc(p.id)}" class="btn btn-dotted">Ver producto</a>
              <button class="btn btn-outline-primary" data-add-cart-id="${esc(p.id)}">
                Agregar al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  async function fetchFirstWorking(paths) {
    let lastErr;
    for (const path of paths) {
      try {
        console.log('[productoscliente.js] Probando JSON en:', path);
        const r = await fetch(path, { cache: 'no-cache' });
        if (!r.ok) throw new Error('HTTP ' + r.status + ' en ' + path);
        const data = await r.json();
        console.log('[productoscliente.js] OK:', path, 'items:', data.length);
        return data;
      } catch (e) {
        console.warn('[productoscliente.js] Falló', path, e);
        lastErr = e;
      }
    }
    throw lastErr || new Error('No pude cargar productos.json');
  }

  function formatCLP(v) {
    const n = Number(v || 0);
    return Number.isFinite(n) ? n.toLocaleString('es-CL') : '0';
  }
  function esc(v) {
    return (v ?? '').toString().replace(/[<>&"]/g, s => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[s]));
  }
});
