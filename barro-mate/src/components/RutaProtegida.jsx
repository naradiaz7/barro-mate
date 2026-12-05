import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Cargando from "./Cargando";

export default function RutaProtegida() {
  const { usuario, cargando } = useAuth();
  const { pathname } = useLocation();

  if (cargando) return <Cargando />;
  if (!usuario) return <Navigate to="/login" replace state={{ desde: pathname }} />;
  return <Outlet />;
}
