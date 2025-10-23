/*sesion*/
export function getSession() {
  try { return JSON.parse(localStorage.getItem("adm_session") || "null"); }
  catch { return null; }
}
export function setSession(user) { localStorage.setItem("adm_session", JSON.stringify(user)); }
export function logout()        { localStorage.removeItem("adm_session"); }

/*entorno*/
const USE_BACKEND = String(import.meta.env.VITE_USE_BACKEND).toLowerCase() === "true";
const BASE_URL    = import.meta.env.VITE_API_BASE_URL || "";

/*validadores*/
export const validators = {
  run:   (v) => /^[0-9]{7,8}[kK0-9]{1}$/.test((v || "").trim()),
  email: (v) => /^(?:[^@\s]+)@(?:duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i.test((v || "").trim()),
};

/*helper http*/
async function http(path, { method = "GET", body, headers, ...rest } = {}) {
  if (!USE_BACKEND) throw new Error("BACKEND_OFF");

  const opts = {
    method,
    headers: { ...(headers || {}) },
    ...rest,
  };
  if (body !== undefined) {
    opts.headers["Content-Type"] = opts.headers["Content-Type"] || "application/json";
    opts.body = typeof body === "string" ? body : JSON.stringify(body);
  }

  const res = await fetch(`${BASE_URL}${path}`, opts);

  // manejo de cuerpo vacio (204 no content etc.)
  if (res.status === 204) return null;

  // intento de extraer payload
  let payload = null;
  const ct = res.headers.get("content-type") || "";
  try {
    if (ct.includes("application/json")) {
      payload = await res.json();
    } else {
      // a veces back envia texto plano en errores
      payload = await res.text();
      if (payload && payload.trim().startsWith("{")) {
        try { payload = JSON.parse(payload); } catch { /* ignore */ }
      }
    }
  } catch {
    payload = null;
  }

  if (!res.ok) {
    // intentar mensaje util
    const msg =
      (typeof payload === "string" && payload) ||
      payload?.message ||
      `HTTP ${res.status}`;
    const err = new Error(msg);
    err.response = { status: res.status, data: payload };
    throw err;
  }

  return payload;
}

/*login*/
export async function login(email, password) {
  if (USE_BACKEND) {
    const data = await http("/api/login", { method: "POST", body: { email, pass: password } });
    // guarda solo lo necesario
    setSession({ id: data.id, nombre: data.nombre, email: data.email, rol: data.rol });
    return data;
  }
  // mock
  await delay(300);
  if (validators.email(email) && password) {
    const data = { id: 1, nombre: "Admin (mock)", email, rol: "ADMIN" };
    setSession(data);
    return data;
  }
  const err = new Error("Credenciales incorrectas");
  err.response = { status: 401, data: "Credenciales incorrectas" };
  throw err;
}

/*regiones*/
const REGIONES_CACHE_KEY = "adm_regiones_v1";

export async function getRegiones() {
  // cache local para no pedirlo cada vez
  try {
    const cached = localStorage.getItem(REGIONES_CACHE_KEY);
    if (cached) {
      const arr = JSON.parse(cached);
      if (Array.isArray(arr)) return arr;
    }
  } catch { /* ignore cache errors */ }

  const res = await fetch("/data/regiones.json", { cache: "no-store" });
  if (!res.ok) throw new Error("No se pudo cargar regiones");
  const data = await res.json();

  let normalizado = [];

  if (Array.isArray(data)) {
    normalizado = data.map((r) => ({
      region: r.region ?? r.nombre ?? "",
      comunas: Array.isArray(r.comunas) ? r.comunas : [],
    }));
  } else if (data && typeof data === "object") {
    normalizado = Object.entries(data).map(([region, comunas]) => ({
      region,
      comunas: Array.isArray(comunas) ? comunas : [],
    }));
  }

  // ordenamos por nombre para q se vea bonis ux
  normalizado.sort((a, b) => a.region.localeCompare(b.region, "es"));

  try {
    localStorage.setItem(REGIONES_CACHE_KEY, JSON.stringify(normalizado));
  } catch { /* ignore */ }

  return normalizado;
}

/*usuarios*/
export async function getUsuarios() {
  if (USE_BACKEND) return await http("/api/usuarios");
  return await loadJsonOnce("adm_usuarios", "/data/usuarios.json");
}
export async function getUsuario(id) {
  if (USE_BACKEND) return await http(`/api/usuarios/${id}`);
  const list = await getUsuarios();
  return list.find(u => String(u.id) === String(id)) || null;
}
export async function createUsuario(u) {
  if (USE_BACKEND) return await http("/api/usuarios", { method: "POST", body: u });
  const list = await getUsuarios();
  const next = [...list, { ...u, id: Date.now() }];
  localStorage.setItem("adm_usuarios", JSON.stringify(next));
  return u;
}
export async function updateUsuario(id, patch) {
  if (USE_BACKEND) return await http(`/api/usuarios/${id}`, { method: "PUT", body: patch });
  const list = await getUsuarios();
  const idx = list.findIndex(x => String(x.id) === String(id));
  if (idx === -1) throw new Error("Usuario no existe");
  list[idx] = { ...list[idx], ...patch };
  localStorage.setItem("adm_usuarios", JSON.stringify(list));
  return list[idx];
}
export async function deleteUsuario(id) {
  if (USE_BACKEND) return await http(`/api/usuarios/${id}`, { method: "DELETE" });
  const list = await getUsuarios();
  localStorage.setItem("adm_usuarios", JSON.stringify(list.filter(x => String(x.id) !== String(id))));
}

/*categorias select*/
export async function getCategorias() {
  if (USE_BACKEND) return await http("/api/categorias");
  return [
    { id: 1, nombre: "Amigurumis pequeños" },
    { id: 2, nombre: "Amigurumis grandes" },
    { id: 3, nombre: "Llaveros" },
    { id: 4, nombre: "Decoración" },
    { id: 5, nombre: "Accesorios" },
  ];
}

/*productos*/
export async function getProductos() {
  if (USE_BACKEND) return await http("/api/productos");
  return await loadJsonOnce("adm_productos", "/data/productos.json");
}
export async function getProducto(id) {
  if (USE_BACKEND) return await http(`/api/productos/${id}`);
  const list = await getProductos();
  return list.find(p => String(p.id) === String(id)) || null;
}
export async function createProducto(p) {
  if (USE_BACKEND) {
    const body = {
      nombre: p.nombre,
      descripcion: p.descripcion,
      precio: Number(p.precio ?? 0),
      stock: Number(p.stock ?? 0),
      stockCritico: Number(p.stockCritico ?? 0),
      imagen: p.imagen,
      estado: (p.estado || "ACTIVO").toUpperCase(),
      fechaCreacion: p.fechaCreacion,
      categoria: p.categoria?.id ? { id: Number(p.categoria.id) } :
                (p.categoriaId ? { id: Number(p.categoriaId) } : null),
    };
    return await http("/api/productos", { method: "POST", body });
  }
}

export async function updateProducto(id, patch) {
  if (USE_BACKEND) {
    const body = {
      ...patch,
      precio: patch.precio != null ? Number(patch.precio) : undefined,
      stock: patch.stock != null ? Number(patch.stock) : undefined,
      stockCritico: patch.stockCritico != null ? Number(patch.stockCritico) : undefined,
      categoria: patch.categoria?.id ? { id: Number(patch.categoria.id) } :
                (patch.categoriaId ? { id: Number(patch.categoriaId) } : null),
    };
    return await http(`/api/productos/${id}`, { method: "PUT", body });
  }
}

export async function deleteProducto(id) {
  if (USE_BACKEND) return await http(`/api/productos/${id}`, { method: "DELETE" });
  const list = await getProductos();
  localStorage.setItem("adm_productos", JSON.stringify(list.filter(x => String(x.id) !== String(id))));
}

/*helpers mock/cache*/
async function loadJsonOnce(key, url) {
  const cached = localStorage.getItem(key);
  if (cached) return JSON.parse(cached);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`No se pudo cargar ${url}`);
  const data = await res.json();
  localStorage.setItem(key, JSON.stringify(data));
  return data;
}
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
