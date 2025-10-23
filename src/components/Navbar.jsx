import { NavLink, useNavigate } from "react-router-dom";
import { logout, getSession } from "../services/api";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const session = getSession();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  // navlink usa .active automaticamente; el estilo lo maneja el css (.sidebar-nav .nav-links a.active)
  const closeOnClick = () => setOpen(false);

  return (
    <nav className="sidebar-nav">
      {/* Logo + nombre */}
      <div className="logo-nombre">
        <img src="/img/icon.png" alt="Logo Pilitejegurumis" />
        <span>Pilitejegurumis</span>
      </div>

      <hr style={{ width: "80%", border: "1px solid #fff", marginBottom: 20 }} />

      {/* boton hamburguesa (solo movil, el css lo oculta en desktop) */}
      <button
        className="menu-toggle"
        aria-label="Abrir/cerrar menú"
        aria-expanded={open ? "true" : "false"}
        onClick={() => setOpen((s) => !s)}
      >
        ☰
      </button>

      {/* Links (verticales). en movil se ocultan/ muestran con .show */}
      <div className={`nav-links ${open ? "show" : ""}`}>
        <NavLink end to="/" onClick={closeOnClick}>
          Inicio
        </NavLink>
        <NavLink to="/usuarios" onClick={closeOnClick}>
          Usuarios
        </NavLink>
        <NavLink to="/productos" onClick={closeOnClick}>
          Productos
        </NavLink>

        {session && (
          <button className="btn btn-light mt-3" onClick={handleLogout}>
            Cerrar sesión
          </button>
        )}
      </div>
    </nav>
  );
}
