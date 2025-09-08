document.addEventListener('DOMContentLoaded', () => {
  const WRAP = document.getElementById('detalle');
  if (!WRAP) return;

  const CANDIDATES = ['../data/productos.json', 'data/productos.json'];

  init();

  async function init() {
    try {
      const params = new URLSearchParams(location.search);
      const idParam = params.get('id');
      const codigoParam = params.get('codigo');

      const productos = await fetchFirstWorking(CANDIDATES);

      // guarda mapa global
      window.PRODUCTS_MAP = new Map(productos.map(p => [String(p.id), p]));

      // buscar por id o por codigo
      let prod = null;
      if (idParam) {
        prod = productos.find(p => String(p.id) === String(idParam));
      } 
      if (!prod && codigoParam) {
        prod = productos.find(p => String(p.codigo) === String(codigoParam));
      }

      if (!prod) {
        WRAP.innerHTML = `
          <div class="col-12 text-center">
            <p class="text-danger">Producto no encontrado.</p>
            <a href="productos.html" class="btn btn-outline-primary">Volver</a>
          </div>`;
        return;
      }

      renderProducto(prod);
      Cart.updateBadge(); // refresca el contador en el navbar
    } catch (e) {
      console.error('[detalle.js] Error cargando producto:', e);
      WRAP.innerHTML = `<div class="col-12 text-center text-danger">No se pudo cargar el producto.</div>`;
    }
  }

  function renderProducto(p) {
    const precioCLP = Number(p.precio || 0).toLocaleString('es-CL');

    WRAP.innerHTML = `
      <div class="col-12 col-lg-6 text-center">
        <img src="${esc(p.imagen)}" alt="${esc(p.nombre)}"
             class="img-fluid rounded shadow-sm border border-2"
             style="border-color:#ffd1d8; max-height:420px; object-fit:cover;">
      </div>

      <div class="col-12 col-lg-6">
        <h2 class="mb-2">${esc(p.nombre)}</h2>
        <div class="mb-2"><span class="badge" style="background:#ffd1d8;color:#333;">${esc(p.categoria || '')}</span></div>
        <p class="mb-3">${esc(p.descripcion || 'Sin descripción')}</p>

        <p class="fs-4 fw-bold" style="color:#7aa9c4;">$ ${precioCLP}</p>

        <div class="d-flex align-items-center gap-2 mb-3">
          <label for="qty" class="form-label mb-0">Cantidad</label>
          <input id="qty" type="number" class="form-control" style="width:100px"
                 value="1" min="1" max="${Number(p.stock || 99)}">
          <small class="text-muted">Stock: ${Number(p.stock || 0)}</small>
        </div>

        <!-- Botón sin data-add-cart-id para manejar cantidad personalizada aquí -->
        <button id="btnAdd" class="btn btn-outline-primary px-4">Agregar al Carrito</button>
      </div>
    `;

    // handler: agrega n unidades (evito duplicar con cart.js usando click)
    const btn = document.getElementById('btnAdd');
    const qtyEl = document.getElementById('qty');
    btn.addEventListener('click', () => {
      const qty = Math.max(1, Number(qtyEl.value) || 1);
      Cart.add(String(p.id), qty);
      Cart.updateBadge();
      // feedback simple
      btn.disabled = true;
      setTimeout(() => (btn.disabled = false), 500);
    });
  }

  async function fetchFirstWorking(paths) {
    let lastErr;
    for (const url of paths) {
      try {
        const r = await fetch(url, { cache: 'no-cache' });
        if (!r.ok) throw new Error('HTTP ' + r.status + ' en ' + url);
        return await r.json();
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error('No se pudo cargar productos.json');
  }

  function esc(v) {
    return (v ?? '').toString().replace(/[<>&"]/g, s => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[s]));
  }
});
