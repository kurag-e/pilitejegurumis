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
console.log(import.meta.env.VITE_API_BASE_URL);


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
                  {/* productos */}
          <Route path="/productos" >
            <Route index element={<ListaProductos />} />
            {/* ruta especifica para crear asi evito errores */}
            <Route path="nuevo" element={<CrearProducto />} />
            {/* lo mismo para k no se vea en blanco despues lloro */}
            <Route path=":id" element={<EditarProducto />} />
          </Route>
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

