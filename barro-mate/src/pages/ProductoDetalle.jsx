import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { FaArrowLeft, FaCartPlus, FaCheck, FaMinus, FaPlus } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";
import { useProductos } from "../context/ProductosContext";
import Cargando from "../components/Cargando";
import ErrorCarga from "../components/ErrorCarga";
import Seo from "../components/Seo";

export default function ProductoDetalle() {
  const { id } = useParams();
  const { addToCart } = useCarrito();
  const { productos, cargando, error, cargarProductos } = useProductos();
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  if (cargando) return <Cargando />;
  if (error) return <ErrorCarga mensaje={error} onReintentar={cargarProductos} />;

  const producto = productos.find((p) => p.id === id);
  if (!producto) return <p className="estado">Producto no encontrado. <Link to="/productos">Volver</Link></p>;

  const handleAdd = () => {
    addToCart(producto, cantidad);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1800);
  };

  return (
    <Row as="section" className="g-3">
      <Seo titulo={producto.nombre} descripcion={producto.descripcion} />
      <Col lg={6}>
        <img className="detalle-img" src={producto.imagen} alt={producto.nombre} />
      </Col>
      <Col lg={6}>
        <div className="detalle-info">
          <span className="categoria">{producto.categoria}</span>
          <h2>{producto.nombre}</h2>
          <p className="precio grande">${producto.precio.toLocaleString("es-AR")}</p>
          <p>{producto.descripcion}</p>
          <div className="cantidad">
            <button onClick={() => setCantidad((c) => Math.max(1, c - 1))} aria-label="Restar uno"><FaMinus size={12} /></button>
            <span>{cantidad}</span>
            <button onClick={() => setCantidad((c) => c + 1)} aria-label="Sumar uno"><FaPlus size={12} /></button>
          </div>
          <button className="btn btn-grande" onClick={handleAdd}>
            {agregado ? <><FaCheck aria-hidden="true" /> ¡Agregado!</> : <><FaCartPlus aria-hidden="true" /> Agregar al carrito</>}
          </button>
          <Link to="/productos" className="volver"><FaArrowLeft aria-hidden="true" /> Seguir mirando</Link>
        </div>
      </Col>
    </Row>
  );
}
