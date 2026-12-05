import Alert from "react-bootstrap/Alert";
import { FaRedo } from "react-icons/fa";

export default function ErrorCarga({ mensaje, onReintentar }) {
  return (
    <div className="estado">
      <Alert variant="danger">{mensaje}</Alert>
      <button className="btn" onClick={onReintentar}><FaRedo aria-hidden="true" /> Reintentar</button>
    </div>
  );
}
