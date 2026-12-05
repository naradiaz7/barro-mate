import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";

export default function CartWidget() {
  const { totalItems } = useCarrito();
  return (
    <Link to="/carrito" className="cart-widget" aria-label={`Carrito con ${totalItems} productos`}>
      <FaShoppingCart size={20} aria-hidden="true" />
      {totalItems > 0 && <span key={totalItems} className="badge">{totalItems}</span>}
    </Link>
  );
}
