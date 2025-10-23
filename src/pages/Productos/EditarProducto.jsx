import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getProducto,
  updateProducto,
  getCategorias
} from "../../services/api";

export default function EditarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [errores, setErrores] = useState({});
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    (async () => {
      // carga producto y categorias del backend
      const [prod, cats] = await Promise.all([
        getProducto(id),
        getCategorias(),
      ]);
      setCategorias(cats || []);
      if (prod) {
        setForm({
          id: prod.id,
          nombre: prod.nombre || "",
          descripcion: prod.descripcion || "",
          precio: prod.precio ?? "",
          stock: prod.stock ?? "",
          stockCritico: prod.stockCritico ?? "",
          // backend espera { categoria: { id } }
          categoriaId: prod.categoria?.id ? String(prod.categoria.id) : "",
          imagen: prod.imagen || "",
          estado: prod.estado || "ACTIVO",
          fechaCreacion: prod.fechaCreacion || "", // "yyyy-MM-dd" si viene
        });
      } else {
        setForm(null);
      }
    })();
  }, [id]);

  if (form === null) return <p>Cargando…</p>;

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const validar = () => {
    const e = {};
    if (!form.nombre || form.nombre.trim().length === 0)
      e.nombre = "Nombre requerido";
    const precio = Number(form.precio);
    const stock = Number(form.stock);
    if (form.precio === "" || !Number.isFinite(precio) || precio <= 0)
      e.precio = "Precio requerido (mayor que 0).";
    if (form.stock === "" || !Number.isInteger(stock) || stock < 0)
      e.stock = "Stock requerido (entero ≥ 0).";
    if (!form.categoriaId) e.categoriaId = "Seleccione categoría.";
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validar()) return;

    const payload = {
      nombre: form.nombre.trim(),
      descripcion: (form.descripcion || "").trim(),
      precio: Number(form.precio),
      stock: Number(form.stock),
      // opcional
      stockCritico:
        form.stockCritico === "" ? undefined : Number(form.stockCritico),
      categoria: { id: Number(form.categoriaId) },
      imagen: form.imagen || "",
      estado: form.estado || "ACTIVO",
      fechaCreacion: form.fechaCreacion || "", // permite q se edite
    };

    await updateProducto(id, payload);
    navigate("/productos");
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="subtitulo mb-0">Editar Producto</h2>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label className="form-label">ID</label>
              <input className="form-control" value={form.id} readOnly />
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">Nombre</label>
              <input
                className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
                value={form.nombre}
                onChange={(e) => set("nombre", e.target.value)}
                maxLength={100}
              />
              {errores.nombre && (
                <div className="invalid-feedback">{errores.nombre}</div>
              )}
            </div>

            <div className="col-12">
              <label className="form-label">Descripción</label>
              <textarea
                className="form-control"
                value={form.descripcion}
                onChange={(e) => set("descripcion", e.target.value)}
                rows={3}
                maxLength={500}
              />
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label">Precio</label>
              <input
                type="number"
                className={`form-control ${errores.precio ? "is-invalid" : ""}`}
                value={form.precio}
                onChange={(e) => set("precio", e.target.value)}
                min={0}
                step={0.01}
              />
              {errores.precio && (
                <div className="invalid-feedback">{errores.precio}</div>
              )}
            </div>

            <div className="col-12 col-md-4">
              <label className="form-label">Stock</label>
              <input
                type="number"
                className={`form-control ${errores.stock ? "is-invalid" : ""}`}
                value={form.stock}
                onChange={(e) => set("stock", e.target.value)}
                min={0}
                step={1}
              />
              {errores.stock && (
                <div className="invalid-feedback">{errores.stock}</div>
              )}
            </div>

<div className="col-md-4">
  <label className="form-label">Stock crítico</label>
  <input
    type="number"
    min={0}
    className="form-control"
    value={form.stockCritico ?? 0}
    onChange={(e)=> set("stockCritico", e.target.value)}
  />
</div>


            <div className="col-12 col-md-6">
              <label className="form-label">Categoría</label>
              <select
                className={`form-select ${errores.categoriaId ? "is-invalid" : ""}`}
                value={form.categoriaId}
                onChange={(e) => set("categoriaId", e.target.value)}
              >
                <option value="">Seleccione…</option>
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
              {errores.categoriaId && (
                <div className="invalid-feedback">{errores.categoriaId}</div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <label className="form-label">Imagen (URL o DataURL)</label>
              <input
                className="form-control"
                value={form.imagen}
                onChange={(e) => set("imagen", e.target.value)}
                placeholder="https://…"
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
