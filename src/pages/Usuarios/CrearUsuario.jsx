import { useEffect, useMemo, useRef, useState } from "react";
import { createUsuario, getRegiones } from "../../services/api";
import { useNavigate } from "react-router-dom";

// utilidades
// dominios permitidos
const EMAIL_OK = ["duoc.cl", "profesor.duoc.cl", "gmail.com"];
function emailOk(email = "") {
  const v = email.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return false;
  const d = v.split("@")[1].toLowerCase();
  return EMAIL_OK.some((x) => d.endsWith(x));
}
// calculo de dv run
function validarRUN(run = "") {
  const clean = run.toUpperCase().replace(/[^0-9K]/g, "");
  if (clean.length < 7 || clean.length > 9) return false;
  const cuerpo = clean.slice(0, -1);
  const dv = clean.slice(-1);
  let suma = 0,
    mul = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo[i], 10) * mul;
    mul = mul === 7 ? 2 : mul + 1;
  }
  const res = 11 - (suma % 11);
  const dvCalc = res === 11 ? "0" : res === 10 ? "K" : String(res);
  return dv === dvCalc;
}

export default function CrearUsuario() {
  const [form, setForm] = useState({
    run: "",
    nombre: "",
    apellidos: "",
    correo: "",
    fechaNacimiento: "",
    tipoUsuario: "",
    region: "",
    comuna: "",
    direccion: "",
  });
  const [regiones, setRegiones] = useState({});
  const [errores, setErrores] = useState({});
  const [tocado, setTocado] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  // refs para enfocar el primer invalid (ux)
  const refs = {
    run: useRef(null),
    nombre: useRef(null),
    apellidos: useRef(null),
    correo: useRef(null),
    tipoUsuario: useRef(null),
    region: useRef(null),
    comuna: useRef(null),
    direccion: useRef(null),
  };

  useEffect(() => {
    (async () => {
      const map = await getRegiones(); // regiones + comunas
      setRegiones(map || {});
    })();
  }, []);

  const comunas = useMemo(() => {
    return form.region && regiones[form.region] ? [...regiones[form.region]] : [];
  }, [form.region, regiones]);

  // helpers
  const set = (k, v) => {
    setForm((s) => ({ ...s, [k]: v }));
    setTocado((t) => ({ ...t, [k]: true }));
  };

  // validaciones
  function validarTodos() {
    const f = {
      ...form,
      run: form.run.trim().toUpperCase().replace(/[.\-]/g, ""),
      nombre: form.nombre.trim(),
      apellidos: form.apellidos.trim(),
      correo: form.correo.trim(),
      direccion: form.direccion.trim(),
      tipoUsuario: (form.tipoUsuario || "").trim(),
      region: (form.region || "").trim(),
      comuna: (form.comuna || "").trim(),
    };
    const e = {};
    if (!(f.run && /^[0-9]{7,8}[K0-9]{1}$/.test(f.run) && validarRUN(f.run)))
      e.run = "RUN inválido o requerido.";
    if (!(f.nombre && f.nombre.length <= 50))
      e.nombre = "Nombre requerido (máx 50 caracteres).";
    if (!(f.apellidos && f.apellidos.length <= 100))
      e.apellidos = "Apellidos requeridos (máx 100).";
    if (!(f.correo && f.correo.length <= 100 && emailOk(f.correo)))
      e.correo =
        "Correo inválido o no permitido (duoc.cl, profesor.duoc.cl o gmail.com).";
    if (!f.tipoUsuario) e.tipoUsuario = "Seleccione el tipo de usuario.";
    if (!f.region) e.region = "Seleccione una región.";
    if (!f.comuna) e.comuna = "Seleccione una comuna.";
    if (!(f.direccion && f.direccion.length <= 300))
      e.direccion = "Dirección requerida (máx 300).";
    setErrores(e);
    return e;
  }

  const invalid = (k) => ((submitted || tocado[k]) && errores[k] ? "is-invalid" : "");

  function focusPrimerInvalido(eObj) {
    const orden = [
      "run",
      "nombre",
      "apellidos",
      "correo",
      "tipoUsuario",
      "region",
      "comuna",
      "direccion",
    ];
    const target = orden.find((k) => eObj[k]);
    if (target && refs[target]?.current) {
      refs[target].current.focus();
      refs[target].current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setSubmitted(true);
    const e = validarTodos();
    if (Object.keys(e).length) {
      focusPrimerInvalido(e);
      return;
    }
    await createUsuario({ id: form.run.trim(), ...form });
    navigate("/usuarios");
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="subtitulo mb-3">Crear Usuario</h2>

        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">RUN</label>
              <input
                ref={refs.run}
                className={`form-control ${invalid("run")}`}
                value={form.run}
                onChange={(e) =>
                  set("run", e.target.value.replace(/[.\-]/g, "").toUpperCase())
                }
                onBlur={validarTodos}
                placeholder="19011022K"
              />
              <div className="form-text">Sin puntos ni guion.</div>
              {(submitted || tocado.run) && errores.run && (
                <div className="invalid-feedback">{errores.run}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Nombre</label>
              <input
                ref={refs.nombre}
                className={`form-control ${invalid("nombre")}`}
                value={form.nombre}
                onChange={(e) => set("nombre", e.target.value)}
                onBlur={validarTodos}
                maxLength={50}
              />
              {(submitted || tocado.nombre) && errores.nombre && (
                <div className="invalid-feedback">{errores.nombre}</div>
              )}
            </div>

            <div className="col-12">
              <label className="form-label">Apellidos</label>
              <input
                ref={refs.apellidos}
                className={`form-control ${invalid("apellidos")}`}
                value={form.apellidos}
                onChange={(e) => set("apellidos", e.target.value)}
                onBlur={validarTodos}
                maxLength={100}
              />
              {(submitted || tocado.apellidos) && errores.apellidos && (
                <div className="invalid-feedback">{errores.apellidos}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Correo</label>
              <input
                ref={refs.correo}
                className={`form-control ${invalid("correo")}`}
                value={form.correo}
                onChange={(e) => set("correo", e.target.value)}
                onBlur={validarTodos}
                placeholder="usuario@duoc.cl"
              />
              <div className="form-text">
                Solo @duoc.cl, @profesor.duoc.cl, o @gmail.com
              </div>
              {(submitted || tocado.correo) && errores.correo && (
                <div className="invalid-feedback">{errores.correo}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Fecha Nacimiento</label>
              <input
                type="date"
                className="form-control"
                value={form.fechaNacimiento}
                onChange={(e) => set("fechaNacimiento", e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Tipo de Usuario</label>
              <select
                ref={refs.tipoUsuario}
                className={`form-select ${invalid("tipoUsuario")}`}
                value={form.tipoUsuario}
                onChange={(e) => set("tipoUsuario", e.target.value)}
                onBlur={validarTodos}
              >
                <option value="">Seleccione…</option>
                <option>Administrador</option>
                <option>Vendedor</option>
                <option>Cliente</option>
              </select>
              {(submitted || tocado.tipoUsuario) && errores.tipoUsuario && (
                <div className="invalid-feedback">{errores.tipoUsuario}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Región</label>
              <select
                ref={refs.region}
                className={`form-select ${invalid("region")}`}
                value={form.region}
                onChange={(e) => {
                  set("region", e.target.value);
                  set("comuna", "");
                }}
                onBlur={validarTodos}
              >
                <option value="">Seleccione región…</option>
                {Object.keys(regiones)
                  .sort((a, b) => a.localeCompare(b, "es"))
                  .map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
              </select>
              {(submitted || tocado.region) && errores.region && (
                <div className="invalid-feedback">{errores.region}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Comuna</label>
              <select
                ref={refs.comuna}
                className={`form-select ${invalid("comuna")}`}
                value={form.comuna}
                onChange={(e) => set("comuna", e.target.value)}
                onBlur={validarTodos}
                disabled={!form.region}
              >
                <option value="">Seleccione comuna…</option>
                {comunas
                  .slice()
                  .sort((a, b) => a.localeCompare(b, "es"))
                  .map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
              {(submitted || tocado.comuna) && errores.comuna && (
                <div className="invalid-feedback">{errores.comuna}</div>
              )}
            </div>

            <div className="col-12">
              <label className="form-label">Dirección</label>
              <input
                ref={refs.direccion}
                className={`form-control ${invalid("direccion")}`}
                value={form.direccion}
                onChange={(e) => set("direccion", e.target.value)}
                onBlur={validarTodos}
                maxLength={300}
              />
              {(submitted || tocado.direccion) && errores.direccion && (
                <div className="invalid-feedback">{errores.direccion}</div>
              )}
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button className="btn btn-primary" type="submit">
              Crear Usuario
            </button>
            <button
              className="btn btn-outline-dark"
              type="reset"
              onClick={() => {
                setForm({
                  run: "",
                  nombre: "",
                  apellidos: "",
                  correo: "",
                  fechaNacimiento: "",
                  tipoUsuario: "",
                  region: "",
                  comuna: "",
                  direccion: "",
                });
                setErrores({});
                setTocado({});
                setSubmitted(false);
              }}
            >
              Limpiar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
