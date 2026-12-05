import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import styled from "styled-components";
import { FaBoxOpen, FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useProductos } from "../context/ProductosContext";
import Cargando from "../components/Cargando";
import ErrorCarga from "../components/ErrorCarga";
import ModalEliminar from "../components/ModalEliminar";
import ProductoForm from "../components/ProductoForm";
import Seo from "../components/Seo";

const Fila = styled.article`
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 100%;
  padding: 0.8rem;
  background: var(--card);
  border-radius: 20px;
  box-shadow: 10px 14px 26px -10px var(--sh), inset -6px -8px 14px var(--lo), inset 6px 8px 14px var(--hi);

  img {
    width: 64px;
    height: 64px;
    object-fit: cover;
    border-radius: 14px;
  }
  div {
    flex: 1;
    min-width: 0;
    display: grid;
    overflow-wrap: anywhere;
  }
`;

const BotonIcono = styled.button`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: var(--arena);
  color: var(--texto);
  transition: background 0.2s;

  &:hover {
    background: var(--miel);
  }
`;

export default function Admin() {
  const { usuario } = useAuth();
  const { productos, cargando, error, cargarProductos, agregarProducto, editarProducto, eliminarProducto, cargarEjemplos } = useProductos();
  const [formulario, setFormulario] = useState(null); // null: cerrado, {}: nuevo, { producto }: edición
  const [aEliminar, setAEliminar] = useState(null);
  const [errorEjemplos, setErrorEjemplos] = useState(null);
  const [importando, setImportando] = useState(false);

  const handleEjemplos = async () => {
    setErrorEjemplos(null);
    setImportando(true);
    try {
      await cargarEjemplos();
    } catch {
      setErrorEjemplos("No pudimos cargar los productos de ejemplo. Intentá de nuevo.");
    } finally {
      setImportando(false);
    }
  };

  const guardar = (datos) =>
    formulario.producto ? editarProducto(formulario.producto.id, datos) : agregarProducto(datos);

  let contenido;
  if (cargando) contenido = <Cargando texto="Cargando productos…" />;
  else if (error) contenido = <ErrorCarga mensaje={error} onReintentar={cargarProductos} />;
  else if (productos.length === 0) {
    contenido = (
      <div className="estado">
        {errorEjemplos && <Alert variant="danger">{errorEjemplos}</Alert>}
        <p>Todavía no hay productos en el catálogo.</p>
        <button className="btn" onClick={handleEjemplos} disabled={importando}>
          <FaBoxOpen aria-hidden="true" /> {importando ? "Cargando…" : "Cargar productos de ejemplo"}
        </button>
      </div>
    );
  } else {
    contenido = (
      <Row xs={1} lg={2} className="g-3">
        {productos.map((p) => (
          <Col key={p.id}>
            <Fila>
              <img src={p.imagen} alt="" />
              <div>
                <strong>{p.nombre}</strong>
                <span>{p.categoria} · ${p.precio.toLocaleString("es-AR")}</span>
              </div>
              <BotonIcono onClick={() => setFormulario({ producto: p })} aria-label={`Editar ${p.nombre}`}><FaEdit /></BotonIcono>
              <BotonIcono onClick={() => setAEliminar(p)} aria-label={`Eliminar ${p.nombre}`}><FaTrash /></BotonIcono>
            </Fila>
          </Col>
        ))}
      </Row>
    );
  }

  return (
    <section>
      <Seo titulo="Panel de gestión" descripcion="Administración del catálogo de Barro Mate." />
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="mb-0">Panel de gestión</h2>
          <span>{usuario.email}</span>
        </div>
        <button className="btn" onClick={() => setFormulario({})}><FaPlus aria-hidden="true" /> Agregar producto</button>
      </div>
      {contenido}
      {formulario && (
        <ProductoForm producto={formulario.producto} onGuardar={guardar} onCerrar={() => setFormulario(null)} />
      )}
      {aEliminar && (
        <ModalEliminar producto={aEliminar} onEliminar={eliminarProducto} onCerrar={() => setAEliminar(null)} />
      )}
    </section>
  );
}
