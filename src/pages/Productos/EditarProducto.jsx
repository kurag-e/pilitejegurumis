import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getProductos, updateProducto } from '../../services/api'

export default function EditarProducto(){
  const { codigo } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)
  const [errores, setErrores] = useState({})

  useEffect(()=>{
    (async()=>{
      const list = await getProductos()
      const p = list.find(x => x.codigo === codigo)
      setForm(p || null)
    })()
  },[codigo])

  if(!form) return <p>Cargando…</p>

  const set = (k,v)=> setForm(s=>({ ...s, [k]:v }))

  const validar = ()=>{
    const e = {}
    if(!form.nombre) e.nombre = 'Nombre requerido'
    if(form.precio === '' || Number(form.precio) < 0) e.precio = 'Precio ≥ 0'
    if(form.stock === '' || Number(form.stock) < 0 || !Number.isInteger(Number(form.stock))) e.stock = 'Stock entero ≥ 0'
    if(!form.categoria) e.categoria = 'Seleccione categoría'
    setErrores(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async(e)=>{
    e.preventDefault()
    if(!validar()) return
    await updateProducto(codigo, { ...form, precio:Number(form.precio), stock:Number(form.stock) })
    navigate('/productos')
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="subtitulo mb-0">Editar Producto</h2>
        </div>
        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label className="form-label">Código</label>
              <input className="form-control" value={form.codigo} readOnly />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Nombre</label>
              <input className={`form-control ${errores.nombre? 'is-invalid':''}`} value={form.nombre} onChange={e=>set('nombre', e.target.value)} />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>
            <div className="col-12">
              <label className="form-label">Descripción</label>
              <textarea className="form-control" value={form.descripcion||''} onChange={e=>set('descripcion', e.target.value)} rows={3}></textarea>
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label">Precio</label>
              <input type="number" className={`form-control ${errores.precio? 'is-invalid':''}`} value={form.precio} onChange={e=>set('precio', e.target.value)} />
              {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label">Stock</label>
              <input type="number" className={`form-control ${errores.stock? 'is-invalid':''}`} value={form.stock} onChange={e=>set('stock', e.target.value)} />
              {errores.stock && <div className="invalid-feedback">{errores.stock}</div>}
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label">Stock crítico</label>
              <input type="number" className="form-control" value={form.stockCritico||''} onChange={e=>set('stockCritico', e.target.value)} />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Categoría</label>
              <select className={`form-select ${errores.categoria? 'is-invalid':''}`} value={form.categoria||''} onChange={e=>set('categoria', e.target.value)}>
                <option value="">Seleccione…</option>
                <option>BT21</option>
                <option>Idols</option>
                <option>Otros</option>
              </select>
              {errores.categoria && <div className="invalid-feedback">{errores.categoria}</div>}
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Imagen (URL o DataURL)</label>
              <input className="form-control" value={form.imagen||''} onChange={e=>set('imagen', e.target.value)} placeholder="https://…" />
              {form.imagen && (
                <img src={form.imagen.startsWith('http')? form.imagen : form.imagen.replace('..','')} alt="Vista previa" className="img-fluid rounded mt-2" style={{maxWidth:160}} />
              )}
            </div>
          </div>
          <div className="d-flex flex-wrap gap-2 mt-4">
            <button className="btn btn-principal btn-primary" type="submit">Guardar cambios</button>
          </div>
        </form>
      </div>
    </div>
  )
}
