import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ListaUsuarios from "./pages/Usuarios/ListaUsuarios";
import CrearUsuario from "./pages/Usuarios/CrearUsuario";
import EditarUsuario from "./pages/Usuarios/EditarUsuario";
import ListaProductos from "./pages/Productos/ListaProductos";
import CrearProducto from "./pages/Productos/CrearProducto";
import EditarProducto from "./pages/Productos/EditarProducto";
import { getSession } from "./services/api";

function PrivateRoute({ children }) {
  const session = getSession();
  if (!session) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      {/* login fuera del layout */}
      <Route path="/login" element={<Login />} />

      {/* y el resto si usa layout */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Home />} />
        <Route path="usuarios" element={<ListaUsuarios />} />
        <Route path="usuarios/nuevo" element={<CrearUsuario />} />
        <Route path="usuarios/:id" element={<EditarUsuario />} />
        <Route path="productos" element={<ListaProductos />} />
        <Route path="productos/nuevo" element={<CrearProducto />} />
        <Route path="productos/:codigo" element={<EditarProducto />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function Layout() {
  return (
    <div className="layout d-flex" style={{ minHeight: "100vh" }}>
      <Navbar />
      <div className="content flex-grow-1 d-flex flex-column">
        <main className="container py-4 flex-grow-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
