(function () {
  // evita re-inicializar si el script se incluye dos veces
  if (window.__PT_CART_INIT__) {
    console.warn('[cart.js] Ya estaba inicializado. Ignorando duplicado.');
    return;
  }
  window.__PT_CART_INIT__ = true;

  const KEY = 'pt_cart'; // [{id, qty}]

  // api pública
  const Cart = {
    add,
    remove,
    setQty,
    get,
    clear,
    sumQty,
    updateBadge
  };
  window.Cart = Cart;

  // init
  document.addEventListener('DOMContentLoaded', () => {
    // dedupe inmediato por si había basura vieja
    _save(_dedupe(_load()));

    // badge al cargar
    updateBadge();

    // delegación global una sola vez
    if (!document.body.dataset.ptCartListenerAttached) {
      document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-add-cart-id]');
        if (!btn) return;
        const id = String(btn.getAttribute('data-add-cart-id') || '').trim();
        if (!id) return;

        add(id, 1);
        updateBadge();

        // feedback simple
        btn.disabled = true;
        setTimeout(() => (btn.disabled = false), 300);
      });
      document.body.dataset.ptCartListenerAttached = '1';
    }
  });

  // storage helpers
  function _load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
    catch { return []; }
  }
  function _save(arr) {
    localStorage.setItem(KEY, JSON.stringify(arr));
  }
  function _dedupe(arr) {
    const map = new Map();
    for (const it of (arr || [])) {
      const id = String(it?.id ?? '').trim();
      if (!id) continue;
      const qty = Math.max(1, Number(it?.qty) || 1);
      map.set(id, (map.get(id) || 0) + qty);
    }
    return Array.from(map, ([id, qty]) => ({ id, qty }));
  }

  // api
  function get() {
    // siempre devolvemos deduplicado
    return _dedupe(_load());
  }

  function add(id, qty = 1) {
    id  = String(id).trim();
    qty = Math.max(1, Number(qty) || 1);

    const arr = _load();
    const i = arr.findIndex(it => String(it.id) === id);
    if (i >= 0) {
      arr[i].qty = Math.max(1, Number(arr[i].qty) || 1) + qty;
    } else {
      arr.push({ id, qty });
    }
    _save(_dedupe(arr));
  }

  function setQty(id, qty) {
    id  = String(id).trim();
    qty = Math.max(1, Number(qty) || 1);

    const arr = _load();
    const i = arr.findIndex(it => String(it.id) === id);
    if (i >= 0) {
      arr[i].qty = qty;
      _save(_dedupe(arr));
    }
  }

  function remove(id) {
    id = String(id).trim();
    const arr = _load().filter(it => String(it.id) !== id);
    _save(_dedupe(arr));
  }

  function clear() {
    _save([]);
  }

  function sumQty() {
    return get().reduce((acc, it) => acc + (Number(it.qty) || 0), 0);
  }

  function updateBadge() {
    const count = sumQty();

    // soporte para varios selectores: id viejo/nuevo o clase reutilizable
    const nodes = document.querySelectorAll('#cartCount, #cart-count, .js-cart-count');
    if (!nodes.length) return;

    nodes.forEach(el => {
      el.textContent = String(count);
      el.style.display = count > 0 ? 'inline-block' : 'none';
    });
  }
})();
