import { useEffect, useMemo, useState } from "react";
import { createUsuario, getRegiones } from "../../services/api";
import { useNavigate } from "react-router-dom";

// dominios permitidos
const EMAIL_OK = ["duoc.cl", "profesor.duoc.cl", "gmail.com"];
const emailOk = (v = "") => {
  const x = v.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)) return false;
  const d = x.split("@")[1].toLowerCase();
  return EMAIL_OK.some((dom) => d.endsWith(dom));
};

function hoyISO() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export default function CrearUsuario() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    pass: "",
    rol: "",
    estado: "ACTIVO",
    fechaCreacion: hoyISO(),
    region: "",
    comuna: "",
    direccion: "",
  });

  const [tocado, setTocado] = useState({});
  const [errores, setErrores] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // regiones/comunas
  const [regiones, setRegiones] = useState([]);
  const [cargandoReg, setCargandoReg] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setCargandoReg(true);
        const data = await getRegiones(); // devuelve [{region, comunas[]}]
        setRegiones(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Error cargando regiones:", e);
        setRegiones([]);
      } finally {
        setCargandoReg(false);
      }
    })();
  }, []);

  const regionSel = useMemo(
    () => regiones.find((r) => (r.region || "") === (form.region || "")) || null,
    [regiones, form.region]
  );
  const comunasOpts = regionSel?.comunas ?? [];

  const set = (k, v) => {
    setForm((s) => ({ ...s, [k]: v }));
    setTocado((t) => ({ ...t, [k]: true }));
  };

  const validar = () => {
    const e = {};
    if (!form.nombre || form.nombre.trim().length > 50)
      e.nombre = "Nombre requerido (máx 50).";
    if (!form.email || !emailOk(form.email) || form.email.length > 100)
      e.email = "Correo inválido o no permitido.";
    if (!form.pass || form.pass.length < 4)
      e.pass = "Contraseña requerida (mín 4).";
    if (!form.rol) e.rol = "Seleccione rol.";
    if (!form.estado) e.estado = "Seleccione estado.";

    if (!form.region) e.region = "Seleccione una región.";
    if (!form.comuna) e.comuna = "Seleccione una comuna.";
    if (!form.direccion || form.direccion.trim().length < 3)
      e.direccion = "Ingrese dirección (mín 3).";

    setErrores(e);
    return e;
  };

  const invalid = (k) =>
    (submitted || tocado[k]) && errores[k] ? "is-invalid" : "";

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setSubmitted(true);
    const e = validar();
    if (Object.keys(e).length) return;

    const payload = {
      nombre: form.nombre.trim(),
      email: form.email.trim(),
      pass: form.pass,
      rol: form.rol.toUpperCase(),
      estado: form.estado.toUpperCase(),
      fechaCreacion: form.fechaCreacion,
      region: form.region,
      comuna: form.comuna,
      direccion: form.direccion,
    };

    await createUsuario(payload);
    navigate("/usuarios");
  };

  const limpiar = () => {
    setForm({
      nombre: "",
      email: "",
      pass: "",
      rol: "",
      estado: "ACTIVO",
      fechaCreacion: hoyISO(),
      region: "",
      comuna: "",
      direccion: "",
    });
    setErrores({});
    setTocado({});
    setSubmitted(false);
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="subtitulo mb-3">Crear Usuario</h2>

        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Nombre</label>
              <input
                className={`form-control ${invalid("nombre")}`}
                value={form.nombre}
                onChange={(e) => set("nombre", e.target.value)}
                maxLength={50}
              />
              {(submitted || tocado.nombre) && errores.nombre && (
                <div className="invalid-feedback">{errores.nombre}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Correo</label>
              <input
                className={`form-control ${invalid("email")}`}
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="usuario@duoc.cl"
                maxLength={100}
              />
              <div className="form-text">
                Solo @duoc.cl, @profesor.duoc.cl, o @gmail.com
              </div>
              {(submitted || tocado.email) && errores.email && (
                <div className="invalid-feedback">{errores.email}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className={`form-control ${invalid("pass")}`}
                value={form.pass}
                onChange={(e) => set("pass", e.target.value)}
              />
              {(submitted || tocado.pass) && errores.pass && (
                <div className="invalid-feedback">{errores.pass}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Rol</label>
              <select
                className={`form-select ${invalid("rol")}`}
                value={form.rol}
                onChange={(e) => set("rol", e.target.value)}
              >
                <option value="">Seleccione…</option>
                <option value="ADMIN">Administrador</option>
                <option value="VENDEDOR">Vendedor</option>
                <option value="CLIENTE">Cliente</option>
              </select>
              {(submitted || tocado.rol) && errores.rol && (
                <div className="invalid-feedback">{errores.rol}</div>
              )}
            </div>

            {/* Región / Comuna / Dirección */}
            <div className="col-md-4">
              <label className="form-label">Región</label>
              <select
                className={`form-select ${invalid("region")}`}
                value={form.region}
                onChange={(e) => {
                  set("region", e.target.value);
                  set("comuna", "");
                }}
                disabled={cargandoReg}
              >
                <option value="">
                  {cargandoReg ? "Cargando..." : "Seleccione región..."}
                </option>
                {regiones.map((r) => (
                  <option key={r.region} value={r.region}>
                    {r.region}
                  </option>
                ))}
              </select>
              {(submitted || tocado.region) && errores.region && (
                <div className="invalid-feedback">{errores.region}</div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Comuna</label>
              <select
                className={`form-select ${invalid("comuna")}`}
                value={form.comuna}
                onChange={(e) => set("comuna", e.target.value)}
                disabled={!regionSel}
              >
                <option value="">
                  {regionSel ? "Seleccione comuna..." : "Primero elija región"}
                </option>
                {comunasOpts.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {(submitted || tocado.comuna) && errores.comuna && (
                <div className="invalid-feedback">{errores.comuna}</div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Dirección</label>
              <input
                className={`form-control ${invalid("direccion")}`}
                value={form.direccion}
                onChange={(e) => set("direccion", e.target.value)}
                placeholder="Calle 123, depto, etc."
              />
              {(submitted || tocado.direccion) && errores.direccion && (
                <div className="invalid-feedback">{errores.direccion}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Estado</label>
              <select
                className={`form-select ${invalid("estado")}`}
                value={form.estado}
                onChange={(e) => set("estado", e.target.value)}
              >
                <option value="ACTIVO">ACTIVO</option>
                <option value="INACTIVO">INACTIVO</option>
              </select>
              {(submitted || tocado.estado) && errores.estado && (
                <div className="invalid-feedback">{errores.estado}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Fecha creación</label>
              <input
                type="date"
                className="form-control"
                value={form.fechaCreacion}
                onChange={(e) => set("fechaCreacion", e.target.value)}
              />
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button className="btn btn-primary" type="submit">
              Crear Usuario
            </button>
            <button className="btn btn-outline-dark" type="button" onClick={limpiar}>
              Limpiar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
