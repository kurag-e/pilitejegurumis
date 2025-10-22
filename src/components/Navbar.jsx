import { NavLink, useNavigate } from 'react-router-dom'
import { logout, getSession } from '../services/api'


export default function Navbar(){
const navigate = useNavigate()
const session = getSession()
const handleLogout = ()=>{ logout(); navigate('/login', { replace:true }) }
return (
<nav>
<div className="logo-nombre">
<img src="/img/icon.png" alt="Logo Pilitejegurumis" />
<span>Pilitejegurumis</span>
</div>
<hr style={{width:'80%', border:'1px solid #fff', marginBottom:20}} />
<div className="nav-links show">
<NavLink to="/" end className={({isActive})=> isActive? 'active':''}>Inicio</NavLink>
<NavLink to="/usuarios" className={({isActive})=> isActive? 'active':''}>Usuarios</NavLink>
<NavLink to="/productos" className={({isActive})=> isActive? 'active':''}>Productos</NavLink>
{session && (
<button className="btn btn-light mt-3" onClick={handleLogout}>Logout</button>
)}
</div>
</nav>
)
}