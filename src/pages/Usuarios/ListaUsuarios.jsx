import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getUsuarios, deleteUsuario } from "../../services/api";

export default function ListaUsuarios() {
  const [rows, setRows] = useState([]);
  const [rol, setRol] = useState("");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  const cargar = async () => {
    try {
      setLoading(true);
      const data = await getUsuarios();
      setRows(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const filtrados = useMemo(() => {
    const query = q.trim().toLowerCase();
    return rows.filter((u) => {
      const matchRol = !rol || (u.rol || "").toUpperCase() === rol.toUpperCase();
      const hayQ =
        !query ||
        `${u.nombre || ""} ${u.email || ""} ${u.rol || ""} ${u.estado || ""} ${u.region || ""} ${u.comuna || ""} ${u.direccion || ""}`
          .toLowerCase()
          .includes(query);
      return matchRol && hayQ;
    });
  }, [rows, rol, q]);

  const onDelete = async (id) => {
    if (!confirm("¿Eliminar usuario?")) return;
    await deleteUsuario(id);
    cargar();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="subtitulo mb-0">Listado de Usuarios</h2>
        <Link to="/usuarios/nuevo" className="btn btn-dotted">Nuevo usuario</Link>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <select value={rol} onChange={(e)=>setRol(e.target.value)} className="form-select">
            <option value="">Todos los roles</option>
            <option value="ADMIN">Administrador</option>
            <option value="VENDEDOR">Vendedor</option>
            <option value="CLIENTE">Cliente</option>
          </select>
        </div>
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
          <input value={q} onChange={(e)=>setQ(e.target.value)} className="form-control" placeholder="Buscar…" />
        </div>
      </div>

      {loading ? (
        <p className="text-muted">Cargando…</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Fecha</th>
                <th>Región</th>
                <th>Comuna</th>
                <th>Dirección</th>
                <th style={{ width: 150 }}>Acciones</th>
              </tr>
            </thead>
<tbody>
  {filtrados.map((u) => (
    <tr key={u.id}>
      <td>{u.nombre}</td>
      <td>{u.email}</td>
      <td>
        <span className={`badge ${
          (u.rol||"").toUpperCase()==="ADMIN" ? "bg-primary" :
          (u.rol||"").toUpperCase()==="VENDEDOR" ? "bg-info text-dark" :
          "bg-secondary"
        }`}>
          {u.rol}
        </span>
      </td>
      <td>
        <span className={`badge ${
          (u.estado||"").toUpperCase()==="ACTIVO" ? "bg-success" : "bg-danger"
        }`}>
          {u.estado}
        </span>
      </td>

      {/* NUEVAS COLUMNAS */}
      <td>{u.region || "-"}</td>
      <td>{u.comuna || "-"}</td>
      <td>{u.direccion || "-"}</td>

      <td>{u.fechaCreacion || "-"}</td>
      <td className="text-nowrap">
        <Link className="btn btn-sm btn-outline-dark me-1" to={`/usuarios/${u.id}`}>Editar</Link>
        <button className="btn btn-sm btn-outline-danger" onClick={()=>onDelete(u.id)}>Eliminar</button>
      </td>
    </tr>
  ))}
</tbody>

          </table>
        </div>
      )}
    </div>
  );
}
