import { useEffect, useMemo, useState } from 'react'
import { getUsuarios, deleteUsuario } from '../../services/api'
import { Link } from 'react-router-dom'


export default function ListaUsuarios(){
const [rows, setRows] = useState([])
const [tipo, setTipo] = useState('')
const [q, setQ] = useState('')


const cargar = async()=> setRows(await getUsuarios())
useEffect(()=>{ cargar() },[])


const filtrados = useMemo(()=>{
return rows.filter(u=>
(!tipo || u.tipoUsuario === tipo) &&
(!q || `${u.run} ${u.nombre} ${u.apellidos} ${u.correo}`.toLowerCase().includes(q.toLowerCase()))
)
},[rows, tipo, q])


const onDelete = async(id)=>{
if(!confirm('¿Eliminar usuario?')) return
await deleteUsuario(id)
cargar()
}
return (
<div>
<div className="d-flex justify-content-between align-items-center mb-3">
<h2 className="subtitulo mb-0">Listado de Usuarios</h2>
<Link to="/usuarios/nuevo" className="btn btn-dotted">Nuevo usuario</Link>
</div>


<div className="row g-2 mb-3">
<div className="col-12 col-sm-6 col-md-4 col-lg-3">
<select value={tipo} onChange={e=>setTipo(e.target.value)} className="form-select">
<option value="">Todos los usuarios</option>
<option>Administrador</option>
<option>Vendedor</option>
<option>Cliente</option>
</select>
</div>
<div className="col-12 col-sm-6 col-md-4 col-lg-3">
<input value={q} onChange={e=>setQ(e.target.value)} className="form-control" placeholder="Buscar…" />
</div>
</div>


<div className="table-responsive">
<table className="table table-striped align-middle">
<thead>
<tr>
<th>RUN</th><th>Nombre</th><th>Correo</th><th>Tipo</th><th>Región</th><th>Acciones</th>
</tr>
</thead>
<tbody>
{filtrados.map(u=> (
<tr key={u.id}>
<td>{u.run}</td>
<td>{u.nombre} {u.apellidos}</td>
<td>{u.correo}</td>
<td><span className={`badge ${u.tipoUsuario==='Administrador'?'badge-admin':u.tipoUsuario==='Vendedor'?'badge-vendedor':'badge-cliente'}`}>{u.tipoUsuario}</span></td>
<td>{u.region}</td>
<td className="text-nowrap">
<Link className="btn btn-sm btn-outline-dark me-1" to={`/usuarios/${u.id}`}>Editar</Link>
<button className="btn btn-sm btn-outline-danger" onClick={()=>onDelete(u.id)}>Eliminar</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
)
}