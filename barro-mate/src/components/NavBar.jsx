import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import { FaBars, FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import CartWidget from "./CartWidget";

export default function NavBar() {
  const { usuario, logout } = useAuth();
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <Navbar expand="lg" expanded={abierto} onToggle={setAbierto}>
      <Link to="/" className="logo" onClick={cerrar}>Barro Mate</Link>
      <div className="navbar-acciones">
        <CartWidget />
        <Navbar.Toggle aria-controls="menu" label="Abrir o cerrar el menú"><FaBars /></Navbar.Toggle>
      </div>
      <Navbar.Collapse id="menu">
        <ul>
          <li><NavLink to="/" onClick={cerrar}>Inicio</NavLink></li>
          <li><NavLink to="/productos" onClick={cerrar}>Productos</NavLink></li>
          <li><NavLink to="/carrito" onClick={cerrar}>Carrito</NavLink></li>
          {usuario ? (
            <>
              <li><NavLink to="/admin" onClick={cerrar}>Panel</NavLink></li>
              <li><button onClick={() => { cerrar(); logout(); }}><FaSignOutAlt aria-hidden="true" /> Salir</button></li>
            </>
          ) : (
            <li><NavLink to="/login" onClick={cerrar}><FaSignInAlt aria-hidden="true" /> Ingresar</NavLink></li>
          )}
        </ul>
      </Navbar.Collapse>
    </Navbar>
  );
}
