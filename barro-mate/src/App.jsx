import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import RutaProtegida from "./components/RutaProtegida";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import ProductoDetalle from "./pages/ProductoDetalle";
import Carrito from "./pages/Carrito";
import Acceso from "./pages/Acceso";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Acceso key="login" />} />
        <Route path="/registro" element={<Acceso key="registro" registro />} />
        <Route element={<RutaProtegida />}>
          <Route path="/admin" element={<Admin />} />
        </Route>
        <Route path="*" element={<p className="estado">Página no encontrada.</p>} />
      </Route>
    </Routes>
  );
}
