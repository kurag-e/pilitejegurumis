document.addEventListener('DOMContentLoaded', () => {
  const grid  = document.getElementById('cartGrid');
  const total = document.getElementById('cartTotal');
  if (!grid || !total) {
    console.warn('[carrito.js] Faltan #cartGrid o #cartTotal');
    return;
  }

  // cache del catálogo para no refetch en cada cambio de cantidad
  let productsMap = null;

  // rutas candidatas para productos.json (soporta /cliente/ o raíz)
  const JSON_CANDIDATES = ['../data/productos.json', 'data/productos.json'];

  // init
  (async function init() {
    try {
      const productos = await fetchFirstWorking(JSON_CANDIDATES);
      productsMap = new Map(productos.map(p => [String(p.id), p]));
      render();                               // primer render
    } catch (e) {
      console.error('[carrito.js] Error cargando productos:', e);
      grid.innerHTML = `<div class="col-12"><p class="text-danger">No se pudo cargar el carrito.</p></div>`;
      total.textContent = '$0';
    }
  })();

  // delegación de eventos (se agrega una sola vez)
  grid.addEventListener('input', (e) => {
    const inp = e.target.closest('[data-action="qty"]');
    if (!inp) return;
    const id  = inp.dataset.id;
    let qty   = Math.max(1, parseInt(inp.value || '1', 10));
    Cart.setQty(id, qty);                     // guarda en localStorage
    render();                                 // re-pinta
    Cart.updateBadge?.();                     // actualiza badge si existe
  });

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    if (!btn) return;
    const id = btn.dataset.id;
    Cart.remove(id);                          // quita del localStorage
    render();
    Cart.updateBadge?.();
  });

  // render principal (cards uniformes)
  function render() {
    const cart = Cart.get();                  // [{id, qty}]
    if (!cart || cart.length === 0) {
      grid.innerHTML = `<div class="col-12"><p class="text-center text-muted">Tu carrito está vacío.</p></div>`;
      total.textContent = '$0';
      Cart.updateBadge?.();
      return;
    }

    let html = '';
    let suma = 0;

    for (const it of cart) {
      const p = productsMap?.get(String(it.id));
      if (!p) continue;

      const qty       = Math.max(1, Number(it.qty) || 1);
      const price     = Number(p.precio) || 0;
      const lineTotal = price * qty;
      suma += lineTotal;

      html += `
        <div class="col-12 col-sm-6 col-lg-4">
          <div class="cart-card h-100">
            <img class="thumb" src="${esc(p.imagen)}" alt="${esc(p.nombre)}">
            <div class="card-body">
              <div class="title" title="${esc(p.nombre)}">${esc(p.nombre)}</div>
              <div class="small text-muted">${esc(p.categoria || '')}</div>
              <div class="price mb-1">$ ${price.toLocaleString('es-CL')}</div>
              <div class="controls">
                <input type="number" class="qty" min="1" value="${qty}"
                       data-id="${esc(p.id)}" data-action="qty">
                <button class="btn btn-sm btn-remove"
                        data-id="${esc(p.id)}" data-action="remove">Eliminar</button>
                <div class="ms-auto fw-semibold">$ ${lineTotal.toLocaleString('es-CL')}</div>
              </div>
            </div>
          </div>
        </div>`;
    }

    grid.innerHTML = html;
    total.textContent = `$${suma.toLocaleString('es-CL')}`;
  }

  // helpers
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

  function esc(v) {
    return (v ?? '').toString().replace(/[<>&"]/g, s => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[s]));
  }
});
