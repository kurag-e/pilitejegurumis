import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getProductos, deleteProducto } from "../../services/api";

const CLP = new Intl.NumberFormat("es-CL");

export default function ListaProductos() {
  const [rows, setRows] = useState([]);
  const [categoria, setCategoria] = useState("");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargar = async () => {
    try {
      setError("");
      setLoading(true);
      const data = await getProductos();
      // asegurar arreglos y normalizar campos para q funque lo de stockCritico
      const list = (Array.isArray(data) ? data : []).map((p) => ({
        ...p,
        precio: p?.precio ?? 0,
        stock: p?.stock ?? 0,
        stockCritico: p?.stockCritico ?? 0,
        categoria: p?.categoria ?? null,
      }));
      setRows(list);
    } catch (e) {
      console.error(e);
      setError("No se pudieron cargar los productos");
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const filtrados = useMemo(() => {
    const query = q.trim().toLowerCase();
    const cat = categoria.trim().toLowerCase();

    return rows.filter((p) => {
      const nombreCat = (p.categoria?.nombre || "").toLowerCase();
      const matchCat = !cat || nombreCat === cat;

      const hayQ =
        !query ||
        `${p.nombre || ""} ${p.descripcion || ""} ${nombreCat}`
          .toLowerCase()
          .includes(query);

      return matchCat && hayQ;
    });
  }, [rows, categoria, q]);

  const onDelete = async (id) => {
    if (!confirm("¿Eliminar producto?")) return;
    await deleteProducto(id);
    cargar();
  };

  const renderEstadoStock = (p) => {
    const stock = Number(p.stock ?? 0);
    const crit = Number(p.stockCritico ?? 0);
    const critico = stock <= crit;
    return (
      <span
        className={`badge ${critico ? "bg-danger" : "bg-success"}`}
        title={`Stock: ${stock} | Mínimo: ${crit}`}
      >
        {critico ? "CRÍTICO" : "OK"}
      </span>
    );
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="subtitulo mb-0">Listado de Productos</h2>
        <Link to="/productos/nuevo" className="btn btn-dotted">
          Nuevo producto
        </Link>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <input
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="form-control"
            placeholder="Filtrar por categoría…"
          />
        </div>
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="form-control"
            placeholder="Buscar producto…"
          />
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p className="text-muted">Cargando…</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Stock crítico</th>
                <th>Categoría</th>
                <th>Estado de stock</th>
                <th style={{ width: 150 }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((p) => {
                const precio = Number(p.precio ?? 0);
                const stock = Number(p.stock ?? 0);
                const crit = Number(p.stockCritico ?? 0);
                return (
                  <tr key={p.id}>
                    <td>
                      {p.imagen ? (
                        <img
                          src={p.imagen}
                          alt={p.nombre || "Imagen"}
                          style={{
                            width: 64,
                            height: 64,
                            objectFit: "cover",
                            borderRadius: 8,
                          }}
                        />
                      ) : (
                        <span className="text-muted">Sin imagen</span>
                      )}
                    </td>
                    <td>{p.nombre || "-"}</td>
                    <td>{p.descripcion || "-"}</td>
                    <td>${CLP.format(isFinite(precio) ? precio : 0)}</td>
                    <td>{isFinite(stock) ? stock : 0}</td>
                    <td>{isFinite(crit) ? crit : 0}</td>
                    <td>{p.categoria?.nombre || "-"}</td>
                    <td>{renderEstadoStock(p)}</td>
                    <td className="text-nowrap">
                      <Link
                        className="btn btn-sm btn-outline-dark me-1"
                        to={`/productos/${p.id}`}
                      >
                        Editar
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDelete(p.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtrados.length === 0 && (
                <tr>
                  <td colSpan={9} className="text-center text-muted py-4">
                    Sin resultados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
