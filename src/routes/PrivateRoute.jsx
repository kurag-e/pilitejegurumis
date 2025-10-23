import { Navigate } from "react-router-dom";
import { getSession } from "../services/api";

export default function PrivateRoute({ children }) {
  const s = getSession();
  return s ? children : <Navigate to="/login" replace />;
}
