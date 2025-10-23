import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUsuario, updateUsuario, getRegiones } from "../../services/api";

const EMAIL_OK = ["duoc.cl", "profesor.duoc.cl", "gmail.com"];
const emailOk = (v = "") => {
  const x = v.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)) return false;
  const d = x.split("@")[1].toLowerCase();
  return EMAIL_OK.some((dom) => d.endsWith(dom));
};

export default function EditarUsuario() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [errores, setErrores] = useState({});
  const [tocado, setTocado] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [regiones, setRegiones] = useState([]);
  const [cargandoReg, setCargandoReg] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setCargandoReg(true);
        const data = await getRegiones(); // [{region, comunas}]
        setRegiones(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Error cargando regiones:", e);
        setRegiones([]);
      } finally {
        setCargandoReg(false);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      const u = await getUsuario(id);
      if (!u) {
        setForm(null);
        return;
      }
      setForm({
        id: u.id,
        nombre: u.nombre || "",
        email: u.email || "",
        pass: "", // opcional cambiarla
        rol: (u.rol || "").toUpperCase(),
        estado: (u.estado || "ACTIVO").toUpperCase(),
        fechaCreacion: u.fechaCreacion || "",
        region: u.region || "",
        comuna: u.comuna || "",
        direccion: u.direccion || "",
      });
    })();
  }, [id]);

  const set = (k, v) => {
    setForm((s) => ({ ...s, [k]: v }));
    setTocado((t) => ({ ...t, [k]: true }));
  };

  const regionSel = useMemo(
    () =>
      form
        ? regiones.find((r) => (r.region || "") === (form.region || "")) || null
        : null,
    [regiones, form?.region]
  );
  const comunasOpts = regionSel?.comunas ?? [];

  if (form === null) return <p>Cargando…</p>;

  const validar = () => {
    const e = {};
    if (!form.nombre || form.nombre.trim().length > 50)
      e.nombre = "Nombre requerido (máx 50).";
    if (!form.email || !emailOk(form.email) || form.email.length > 100)
      e.email = "Correo inválido o no permitido.";
    if (form.pass && form.pass.length < 4)
      e.pass = "Si cambia, mínimo 4 caracteres.";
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

    const patch = {
      nombre: form.nombre.trim(),
      email: form.email.trim(),
      rol: form.rol.toUpperCase(),
      estado: form.estado.toUpperCase(),
      fechaCreacion: form.fechaCreacion || "",
      region: form.region,
      comuna: form.comuna,
      direccion: form.direccion,
    };
    if (form.pass) patch.pass = form.pass;

    await updateUsuario(id, patch);
    navigate("/usuarios");
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="subtitulo mb-0">Editar Usuario</h2>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">ID</label>
              <input className="form-control" value={form.id} readOnly />
            </div>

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
                maxLength={100}
              />
              {(submitted || tocado.email) && errores.email && (
                <div className="invalid-feedback">{errores.email}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Cambiar contraseña (opcional)</label>
              <input
                type="password"
                className={`form-control ${invalid("pass")}`}
                value={form.pass}
                onChange={(e) => set("pass", e.target.value)}
                placeholder="Dejar en blanco para no cambiar"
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
                value={form.fechaCreacion || ""}
                onChange={(e) => set("fechaCreacion", e.target.value)}
              />
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2 mt-4">
            <button className="btn btn-primary" type="submit">
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
