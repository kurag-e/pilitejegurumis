// sesiones rutas protegidas
export function getSession() {
  try { return JSON.parse(localStorage.getItem('adm_session') || 'null'); }
  catch { return null; }
}
export function setSession(user) {
  localStorage.setItem('adm_session', JSON.stringify(user));
}
export function logout() {
  localStorage.removeItem('adm_session');
}

// utilidades mock
const LS_KEYS = { usuarios: 'adm_usuarios', productos: 'adm_productos' };

async function loadJsonOnce(key, url) {
  const cached = localStorage.getItem(key);
  if (cached) return JSON.parse(cached);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`No se pudo cargar ${url}`);
  const data = await res.json();
  localStorage.setItem(key, JSON.stringify(data));
  return data;
}

// papuregiones
export async function getRegiones() {
  const res = await fetch('/data/regiones.json');
  if (!res.ok) throw new Error('No se pudo cargar regiones');
  return await res.json(); // region y comuna x region
}

// mock users
export async function getUsuarios() {
  return await loadJsonOnce(LS_KEYS.usuarios, '/data/usuarios.json');
}
export async function createUsuario(u) {
  const list = await getUsuarios();
  if (list.some(x => x.id === u.id || x.run === u.run)) {
    throw new Error('RUN ya existe');
  }
  list.push(u);
  localStorage.setItem(LS_KEYS.usuarios, JSON.stringify(list));
  return u;
}
export async function updateUsuario(id, patch) {
  const list = await getUsuarios();
  const idx = list.findIndex(x => x.id === id);
  if (idx === -1) throw new Error('Usuario no existe');
  list[idx] = { ...list[idx], ...patch };
  localStorage.setItem(LS_KEYS.usuarios, JSON.stringify(list));
  return list[idx];
}
export async function deleteUsuario(id) {
  const list = await getUsuarios();
  const next = list.filter(x => x.id !== id);
  localStorage.setItem(LS_KEYS.usuarios, JSON.stringify(next));
}

// mock productos
export async function getProductos(params) {
  // params opcional (q, categoria) filtrar
  const data = await loadJsonOnce(LS_KEYS.productos, '/data/productos.json');
  if (!params) return data;
  const { q = '', categoria = '' } = params;
  const qn = q.toString().toLowerCase().trim();
  const cat = categoria.toString().toLowerCase().trim();
  return data.filter(p => {
    const okQ = !qn || [p.nombre, p.codigo, p.categoria].some(v => (v||'').toLowerCase().includes(qn));
    const okC = !cat || (p.categoria||'').toLowerCase() === cat;
    return okQ && okC;
  });
}
export async function createProducto(p) {
  const list = await getProductos();
  if (list.some(x => x.codigo === p.codigo)) throw new Error('Código ya existe');
  list.push(p);
  localStorage.setItem(LS_KEYS.productos, JSON.stringify(list));
  return p;
}
export async function updateProducto(codigo, patch) {
  const list = await getProductos();
  const idx = list.findIndex(x => x.codigo === codigo);
  if (idx === -1) throw new Error('Producto no existe');
  list[idx] = { ...list[idx], ...patch };
  localStorage.setItem(LS_KEYS.productos, JSON.stringify(list));
  return list[idx];
}
export async function deleteProducto(codigo) {
  const list = await getProductos();
  const next = list.filter(x => x.codigo !== codigo);
  localStorage.setItem(LS_KEYS.productos, JSON.stringify(next));
}

// validaciones
export const validators = {
  run:   v => /^[0-9]{7,8}[kK0-9]{1}$/.test((v || '').trim()),
  email: v => /^(?:[^@\s]+)@(?:duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i.test((v || '').trim()),
};

// mock login x ahora
export async function login(email, password) {
  const useBackend = import.meta.env.VITE_USE_BACKEND === 'true';
  const baseURL    = import.meta.env.VITE_API_BASE_URL || '';

  if (useBackend && baseURL) {
    // llamada real para cuando tenga backend
    const res = await fetch(`${baseURL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const err = new Error('Auth error');
      err.response = { status: res.status, data: await safeJson(res) };
      throw err;
    }
    const data = await res.json();
    setSession(data);
    return data;
  }

  // mock validaciones login
  await delay(400);
  if (validators.email(email) && password) {
    const data = { email, nombre: 'Admin (mock)' };
    setSession(data);
    return data;
  } else {
    const err = new Error('Credenciales incorrectas');
    err.response = { status: 401, data: { message: 'Credenciales incorrectas' } };
    throw err;
  }
}

// helpers
function delay(ms){ return new Promise(r => setTimeout(r, ms)); }
async function safeJson(res){ try { return await res.json(); } catch { return null; } }
