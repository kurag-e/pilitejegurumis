document.addEventListener('DOMContentLoaded', () => {
  const cont = document.getElementById('productos-destacados');
  if (!cont) return;

  const CANDIDATES = ['../data/productos.json', 'data/productos.json'];

  init();

  async function init() {
    try {
      const productos = await fetchFirstWorking(CANDIDATES);
      window.PRODUCTS_MAP = new Map(productos.map(p => [String(p.id), p]));

      const destacados = (productos.filter(p => p.destacado).length
        ? productos.filter(p => p.destacado)
        : productos
      ).slice(0, 8);

      cont.innerHTML = destacados.map(p => cardHTML(p)).join('');
    } catch (e) {
      console.error('[home.js] Error:', e);
      cont.innerHTML = `<p class="text-danger">No se pudieron cargar los productos.</p>`;
    }
  }

  async function fetchFirstWorking(paths) {
    let lastErr;
    for (const path of paths) {
      try {
        const r = await fetch(path, { cache: 'no-cache' });
        if (!r.ok) throw new Error('HTTP ' + r.status + ' en ' + path);
        return await r.json();
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error('No pude cargar productos.json');
  }

  function cardHTML(p) {
    const precio = Number(p.precio).toLocaleString('es-CL');
    return `
      <div class="col-lg-3 col-md-4 col-sm-6 col-12 mb-4 d-flex justify-content-center">
        <div class="card" style="width: 16rem;">
          <img src="${esc(p.imagen)}" class="card-img-top" alt="${esc(p.nombre)}">
          <div class="card-body text-center d-flex flex-column">
            <h4 class="card-title">${esc(p.nombre)}</h4>
            <small class="text-muted mb-2">${esc(p.categoria || '')}</small>
            <p class="mb-3"><strong>$${precio}</strong></p>
            <button class="btn btn-outline-primary mt-auto" data-add-cart-id="${esc(p.id)}">
              Agregar al Carrito
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function esc(v) {
    return (v ?? '').toString().replace(/[<>&"]/g, s => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[s]));
  }
});
