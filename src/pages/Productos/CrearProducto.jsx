import { useEffect, useState } from "react";
import { createProducto, getCategorias } from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function CrearProducto() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    stockCritico: "",
    estado: "ACTIVO",
    fechaCreacion: new Date().toISOString().slice(0,10),
    categoriaId: "",
    imagen: ""
  });

  const [cats, setCats] = useState([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoadingCats(true);
        const data = await getCategorias();
        setCats(Array.isArray(data) ? data : []);
      } catch (e) {
        setError("No se pudieron cargar las categorías");
      } finally {
        setLoadingCats(false);
      }
    })();
  }, []);

  const set = (k, v) => setForm(s => ({...s, [k]: v}));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // validacion basica
    if (!form.nombre.trim()) return setError("Nombre es obligatorio");
    if (!form.categoriaId)  return setError("Seleccione una categoría");

    const payload = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion?.trim() || "",
      precio: Number(form.precio) || 0,
      stock: Number(form.stock) || 0,
      stockCritico: form.stockCritico === "" ? null : Number(form.stockCritico),
      imagen: form.imagen || null,
      estado: form.estado || "ACTIVO",
      fechaCreacion: form.fechaCreacion,
      categoria: { id: Number(form.categoriaId) } 
    };

    try {
      await createProducto(payload);
      navigate("/productos");
    } catch (e) {
      setError(e?.message || "Error al crear el producto");
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="subtitulo mb-3">Crear producto</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={onSubmit} className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Nombre</label>
            <input className="form-control"
                   value={form.nombre}
                   onChange={(e)=>set("nombre", e.target.value)} />
          </div>

          <div className="col-md-6">
            <label className="form-label">Categoría</label>
            <select className="form-select"
                    value={form.categoriaId}
                    onChange={(e)=>set("categoriaId", e.target.value)}
                    disabled={loadingCats}>
              <option value="">{loadingCats ? "Cargando…" : "Seleccione…"}</option>
              {cats.map(c => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>

          <div className="col-md-12">
            <label className="form-label">Descripción</label>
            <textarea className="form-control"
                      value={form.descripcion}
                      onChange={(e)=>set("descripcion", e.target.value)} />
          </div>

          <div className="col-md-3">
            <label className="form-label">Precio</label>
            <input type="number" className="form-control"
                   value={form.precio}
                   onChange={(e)=>set("precio", e.target.value)} />
          </div>

          <div className="col-md-3">
            <label className="form-label">Stock</label>
            <input type="number" className="form-control"
                   value={form.stock}
                   onChange={(e)=>set("stock", e.target.value)} />
          </div>

          <div className="col-md-3">
            <label className="form-label">Stock crítico</label>
            <input type="number" className="form-control"
                   value={form.stockCritico}
                   onChange={(e)=>set("stockCritico", e.target.value)}
                   placeholder="(opcional)" />
          </div>

          <div className="col-md-3">
            <label className="form-label">Estado</label>
            <select className="form-select"
                    value={form.estado}
                    onChange={(e)=>set("estado", e.target.value)}>
              <option value="ACTIVO">ACTIVO</option>
              <option value="INACTIVO">INACTIVO</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label">Fecha creación</label>
            <input type="date" className="form-control"
                   value={form.fechaCreacion}
                   onChange={(e)=>set("fechaCreacion", e.target.value)} />
          </div>

          <div className="col-md-6">
            <label className="form-label">Imagen (URL)</label>
            <input className="form-control"
                   value={form.imagen}
                   onChange={(e)=>set("imagen", e.target.value)} />
          </div>

          <div className="col-12 mt-2">
            <button className="btn btn-primary" type="submit">Crear</button>
          </div>
        </form>
      </div>
    </div>
  );
}
