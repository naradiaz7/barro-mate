import { Link } from "react-router-dom";
import { FaTimes, FaTrash } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";
import Seo from "../components/Seo";

export default function Carrito() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCarrito();

  if (cart.length === 0) {
    return (
      <p className="estado">
        <Seo titulo="Carrito" descripcion="Tu carrito de compras en Barro Mate." />
        Tu carrito está vacío. <Link to="/productos">Ver productos</Link>
      </p>
    );
  }

  return (
    <section>
      <Seo titulo="Carrito" descripcion="Tu carrito de compras en Barro Mate." />
      <h2>Tu carrito</h2>
      <ul className="carrito-lista">
        {cart.map((p) => (
          <li key={p.id}>
            <img src={p.imagen} alt={p.nombre} />
            <div>
              <strong>{p.nombre}</strong>
              <span>{p.cantidad} × ${p.precio.toLocaleString("es-AR")}</span>
            </div>
            <strong>${(p.precio * p.cantidad).toLocaleString("es-AR")}</strong>
            <button onClick={() => removeFromCart(p.id)} aria-label={`Quitar ${p.nombre}`}><FaTimes /></button>
          </li>
        ))}
      </ul>
      <div className="carrito-total">
        <p>Total: <strong>${totalPrice.toLocaleString("es-AR")}</strong></p>
        <button className="btn btn-sec" onClick={clearCart}><FaTrash aria-hidden="true" /> Vaciar carrito</button>
      </div>
    </section>
  );
}
