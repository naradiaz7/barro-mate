import Spinner from "react-bootstrap/Spinner";

export default function Cargando({ texto = "Cargando…" }) {
  return (
    <div className="estado" role="status">
      <Spinner animation="border" aria-hidden="true" />
      <p>{texto}</p>
    </div>
  );
}
