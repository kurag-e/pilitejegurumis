import { useRef, useState } from "react";
import { createProducto } from "../../services/api";
import { useNavigate } from "react-router-dom";

// utilidades
function uidFromCodigo(codigo = "") {
  const base = codigo
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const rand = Math.random().toString(36).slice(2, 6);
  return `${base || "prod"}-${rand}`;
}
function fileToDataURL(file) {
  return new Promise((resolve) => {
    if (!file) return resolve("");
    const r = new FileReader();
    r.onload = () => resolve(r.result || "");
    r.onerror = () => resolve("");
    r.readAsDataURL(file);
  });
}

export default function CrearProducto() {
  const [form, setForm] = useState({
    codigo: "",
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    stockCritico: "",
    categoria: "",
    imagen: "", // dataURL
  });
  const [tocado, setTocado] = useState({});
  const [errores, setErrores] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const imgRef = useRef(null);
  const navigate = useNavigate();

  const set = (k, v) => {
    setForm((s) => ({ ...s, [k]: v }));
    setTocado((t) => ({ ...t, [k]: true }));
  };

  async function onFileChange(f) {
    const data = await fileToDataURL(f || null);
    set("imagen", data);
  }

  // validaciones
function validarTodos() {
  const f = {
    ...form,
    codigo: (form.codigo || "").trim(),
    nombre: (form.nombre || "").trim(),
    descripcion: (form.descripcion || "").trim(),
  };
  const precio = Number(form.precio);
  const stock = Number(form.stock);
  const sc =
    form.stockCritico === "" ? null : Number(form.stockCritico);

  const e = {};
  if (!(f.codigo && f.codigo.length >= 3 && f.codigo.length <= 20))
    e.codigo = "Código requerido (mín 3, máx 20 caracteres).";
  if (!(f.nombre && f.nombre.length <= 100))
    e.nombre = "Nombre requerido (máx 100 caracteres).";
  if (!(f.descripcion.length <= 500))
    e.descripcion = "Descripción muy larga (máx 500).";

  if (form.precio === "" || !Number.isFinite(precio) || precio <= 0)
    e.precio = "Precio requerido (mayor que 0).";
  if (form.stock === "" || !Number.isInteger(stock) || stock < 0)
    e.stock = "Stock requerido (entero mayor o igual a 0).";

  if (
    !(
      sc === null ||
      (Number.isInteger(sc) && sc >= 0 && sc <= stock)
    )
  )
    e.stockCritico = "Stock crítico debe ser entero ≥ 0 y ≤ stock.";
  if (!form.categoria) e.categoria = "Seleccione una categoría.";

  setErrores(e);
  return e;
}


  const invalid = (k) => ((submitted || tocado[k]) && errores[k] ? "is-invalid" : "");

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validarTodos();
    if (Object.keys(errs).length) {
      // enfoca primer invalido
      const orden = [
        "codigo",
        "nombre",
        "descripcion",
        "precio",
        "stock",
        "stockCritico",
        "categoria",
      ];
      const target = orden.find((k) => errs[k]);
      document.getElementById(target)?.focus();
      return;
    }

    const payload = {
      id: uidFromCodigo(form.codigo),
      codigo: form.codigo.trim(),
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      precio: Number(form.precio),
      stock: Number(form.stock),
      stockCritico:
        form.stockCritico === "" ? undefined : Number(form.stockCritico),
      categoria: form.categoria,
      imagen: form.imagen || "",
    };

    await createProducto(payload);
    navigate("/productos");
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="subtitulo mb-0">Crear Producto</h2>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Código</label>
              <input
                id="codigo"
                className={`form-control ${invalid("codigo")}`}
                value={form.codigo}
                onChange={(e) => set("codigo", e.target.value)}
                onBlur={validarTodos}
                maxLength={20}
              />
              {(submitted || tocado.codigo) && errores.codigo && (
                <div className="invalid-feedback">{errores.codigo}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Nombre</label>
              <input
                id="nombre"
                className={`form-control ${invalid("nombre")}`}
                value={form.nombre}
                onChange={(e) => set("nombre", e.target.value)}
                onBlur={validarTodos}
                maxLength={100}
              />
              {(submitted || tocado.nombre) && errores.nombre && (
                <div className="invalid-feedback">{errores.nombre}</div>
              )}
            </div>

            <div className="col-12">
              <label className="form-label">Descripción</label>
              <textarea
                id="descripcion"
                className={`form-control ${invalid("descripcion")}`}
                value={form.descripcion}
                onChange={(e) => set("descripcion", e.target.value)}
                onBlur={validarTodos}
                maxLength={500}
                rows={3}
              />
              {(submitted || tocado.descripcion) && errores.descripcion && (
                <div className="invalid-feedback">{errores.descripcion}</div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Precio</label>
              <input
                id="precio"
                type="number"
                className={`form-control ${invalid("precio")}`}
                value={form.precio}
                onChange={(e) => set("precio", e.target.value)}
                onBlur={validarTodos}
                min={0}
                step={0.01}
              />
              {(submitted || tocado.precio) && errores.precio && (
                <div className="invalid-feedback">{errores.precio}</div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Stock</label>
              <input
                id="stock"
                type="number"
                className={`form-control ${invalid("stock")}`}
                value={form.stock}
                onChange={(e) => set("stock", e.target.value)}
                onBlur={validarTodos}
                min={0}
                step={1}
              />
              {(submitted || tocado.stock) && errores.stock && (
                <div className="invalid-feedback">{errores.stock}</div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Stock crítico</label>
              <input
                id="stockCritico"
                type="number"
                className={`form-control ${invalid("stockCritico")}`}
                value={form.stockCritico}
                onChange={(e) => set("stockCritico", e.target.value)}
                onBlur={validarTodos}
                min={0}
                step={1}
                placeholder="Opcional"
              />
              {(submitted || tocado.stockCritico) && errores.stockCritico && (
                <div className="invalid-feedback">{errores.stockCritico}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Categoría</label>
              <select
                id="categoria"
                className={`form-select ${invalid("categoria")}`}
                value={form.categoria}
                onChange={(e) => set("categoria", e.target.value)}
                onBlur={validarTodos}
              >
                <option value="">Seleccione categoría…</option>
                <option>BT21</option>
                <option>Idols</option>
                <option>Otros</option>
              </select>
              {(submitted || tocado.categoria) && errores.categoria && (
                <div className="invalid-feedback">{errores.categoria}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Imagen</label>
              <input
                ref={imgRef}
                id="imagen"
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) => onFileChange(e.target.files?.[0])}
              />
              {form.imagen && (
                <img
                  src={form.imagen}
                  alt="Vista previa"
                  className="img-fluid rounded mt-2"
                  style={{ maxWidth: 160 }}
                />
              )}
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button className="btn btn-primary" type="submit">
              Crear Producto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
