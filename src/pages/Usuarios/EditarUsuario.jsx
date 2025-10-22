import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getUsuarios, updateUsuario, getRegiones, validators } from '../../services/api'

export default function EditarUsuario(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)
  const [regiones, setRegiones] = useState({})
  const [errores, setErrores] = useState({})

  useEffect(()=>{
    (async()=>{
      const [list, regs] = await Promise.all([getUsuarios(), getRegiones()])
      const u = list.find(x => x.id === id)
      setForm(u || null)
      setRegiones(regs)
    })()
  },[id])

  if(!form) return <p>Cargando…</p>

  const set = (k,v)=> setForm(s=>({ ...s, [k]:v }))

  const validar = ()=>{
    const e = {}
    if(!form.nombre) e.nombre = 'Nombre requerido'
    if(!form.apellidos) e.apellidos = 'Apellidos requeridos'
    if(!validators.email(form.correo)) e.correo = 'Correo no permitido'
    if(!form.tipoUsuario) e.tipoUsuario = 'Seleccione un tipo'
    if(!form.region) e.region = 'Seleccione región'
    if(!form.comuna) e.comuna = 'Seleccione comuna'
    if(!form.direccion) e.direccion = 'Dirección requerida'
    setErrores(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async(e)=>{
    e.preventDefault()
    if(!validar()) return
    await updateUsuario(id, form)
    navigate('/usuarios')
  }

  const comunas = form.region && regiones[form.region] ? regiones[form.region] : []

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="subtitulo mb-0">Editar Usuario</h2>
        </div>
        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label className="form-label">RUN</label>
              <input className="form-control" value={form.run} readOnly />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Nombre</label>
              <input className={`form-control ${errores.nombre? 'is-invalid':''}`} value={form.nombre} onChange={e=>set('nombre', e.target.value)} />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>
            <div className="col-12">
              <label className="form-label">Apellidos</label>
              <input className={`form-control ${errores.apellidos? 'is-invalid':''}`} value={form.apellidos} onChange={e=>set('apellidos', e.target.value)} />
              {errores.apellidos && <div className="invalid-feedback">{errores.apellidos}</div>}
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Correo</label>
              <input className={`form-control ${errores.correo? 'is-invalid':''}`} value={form.correo} onChange={e=>set('correo', e.target.value)} />
              {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Fecha Nacimiento</label>
              <input type="date" className="form-control" value={form.fechaNacimiento||''} onChange={e=>set('fechaNacimiento', e.target.value)} />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Tipo de Usuario</label>
              <select className={`form-select ${errores.tipoUsuario? 'is-invalid':''}`} value={form.tipoUsuario} onChange={e=>set('tipoUsuario', e.target.value)}>
                <option value="">Seleccione…</option>
                <option>Administrador</option>
                <option>Cliente</option>
                <option>Vendedor</option>
              </select>
              {errores.tipoUsuario && <div className="invalid-feedback">{errores.tipoUsuario}</div>}
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Región</label>
              <select className={`form-select ${errores.region? 'is-invalid':''}`} value={form.region} onChange={e=>{ set('region', e.target.value); set('comuna','') }}>
                <option value="">Seleccione región…</option>
                {Object.keys(regiones).map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              {errores.region && <div className="invalid-feedback">{errores.region}</div>}
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label">Comuna</label>
              <select className={`form-select ${errores.comuna? 'is-invalid':''}`} value={form.comuna} onChange={e=>set('comuna', e.target.value)} disabled={!form.region}>
                <option value="">Seleccione comuna…</option>
                {comunas.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errores.comuna && <div className="invalid-feedback">{errores.comuna}</div>}
            </div>
            <div className="col-12">
              <label className="form-label">Dirección</label>
              <input className={`form-control ${errores.direccion? 'is-invalid':''}`} value={form.direccion} onChange={e=>set('direccion', e.target.value)} />
              {errores.direccion && <div className="invalid-feedback">{errores.direccion}</div>}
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