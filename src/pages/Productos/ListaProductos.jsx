import { useEffect, useMemo, useState } from 'react'
import { getProductos, deleteProducto } from '../../services/api'
import { Link } from 'react-router-dom'
import StockBadge from '../../components/StockBadge'

export default function ListaProductos(){
  const [rows, setRows] = useState([])
  const [q, setQ] = useState('')
  const [categoria, setCategoria] = useState('')

  const cargar = async()=> setRows(await getProductos())
  useEffect(()=>{ cargar() },[])

  const categorias = useMemo(()=> Array.from(new Set(rows.map(r=>r.categoria))),[rows])

  const filtrados = useMemo(()=> {
    return rows.filter(p=>
      (!q || `${p.nombre} ${p.codigo} ${p.categoria}`.toLowerCase().includes(q.toLowerCase())) &&
      (!categoria || p.categoria === categoria)
    )
  }, [rows, q, categoria])

  const onDelete = async(codigo)=>{
    if(!confirm('¿Eliminar producto?')) return
    await deleteProducto(codigo)
    cargar()
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="subtitulo mb-0">Lista de Productos</h2>
        <Link to="/productos/nuevo" className="btn btn-dotted">Nuevo Producto</Link>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-12 col-md-8 col-lg-6">
          <input value={q} onChange={e=>setQ(e.target.value)} className="form-control" placeholder="Buscar por nombre, código o categoría…" />
        </div>
        <div className="col-12 col-md-4 col-lg-3">
          <select value={categoria} onChange={e=>setCategoria(e.target.value)} className="form-select">
            <option value="">Todas las categorías</option>
            {categorias.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead><tr>
            <th>Imagen</th><th>Código</th><th>Nombre</th><th>Precio</th><th>Stock</th><th>Categoría</th><th>Acciones</th>
          </tr></thead>
          <tbody>
            {filtrados.map(p=> (
              <tr key={p.codigo}>
                <td style={{width:90}}>
                  {p.imagen && <img src={p.imagen.startsWith('http')? p.imagen : p.imagen.replace('..','')} alt={p.nombre} className="img-fluid rounded" style={{maxWidth:80}}/>}
                </td>
                <td>{p.codigo}</td>
                <td>{p.nombre}</td>
                <td>${Number(p.precio).toLocaleString('es-CL')}</td>
                <td>
                  {p.stock} <StockBadge stock={p.stock}/>
                </td>
                <td>
                  <span className={`badge ${p.categoria==='BT21'?'badge-bt21':p.categoria==='Idols'?'badge-idols':'badge-otros'}`}>{p.categoria}</span>
                </td>
                <td className="text-nowrap">
                  <Link className="btn btn-sm btn-outline-dark me-1" to={`/productos/${p.codigo}`}>Editar</Link>
                  <button className="btn btn-sm btn-outline-danger" onClick={()=>onDelete(p.codigo)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}