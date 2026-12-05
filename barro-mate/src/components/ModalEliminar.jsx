import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import Modal from "react-bootstrap/Modal";
import { FaTimes, FaTrash } from "react-icons/fa";

export default function ModalEliminar({ producto, onEliminar, onCerrar }) {
  const [error, setError] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  const handleEliminar = async () => {
    setError(null);
    setEliminando(true);
    try {
      await onEliminar(producto.id);
      onCerrar();
    } catch {
      setError("No pudimos eliminar el producto. Intentá de nuevo.");
      setEliminando(false);
    }
  };

  return (
    <Modal show onHide={onCerrar} centered>
      <Modal.Header closeButton closeLabel="Cerrar">
        <Modal.Title>Eliminar producto</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        <p>¿Seguro que querés eliminar <strong>{producto.nombre}</strong>? Esta acción no se puede deshacer.</p>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-sec" onClick={onCerrar}><FaTimes aria-hidden="true" /> Cancelar</button>
        <button className="btn btn-peligro" onClick={handleEliminar} disabled={eliminando}>
          <FaTrash aria-hidden="true" /> {eliminando ? "Eliminando…" : "Eliminar"}
        </button>
      </Modal.Footer>
    </Modal>
  );
}
