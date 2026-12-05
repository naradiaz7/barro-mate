import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { FaSave, FaTimes } from "react-icons/fa";
import { categorias } from "../categorias";

const vacio = { nombre: "", categoria: "", precio: "", imagen: "", descripcion: "" };

function validar({ nombre, categoria, precio, imagen, descripcion }) {
  const errores = {};
  if (!nombre.trim()) errores.nombre = "El nombre es obligatorio.";
  if (!categoria) errores.categoria = "Elegí una categoría.";
  if (!(Number(precio) > 0)) errores.precio = "El precio tiene que ser mayor a 0.";
  if (imagen.trim() && !/^https?:\/\/\S+$/.test(imagen.trim())) errores.imagen = "Tiene que ser un enlace que empiece con http:// o https://.";
  if (descripcion.trim().length < 10) errores.descripcion = "Escribí al menos 10 caracteres.";
  return errores;
}

// Sin "producto" crea uno nuevo; con "producto" lo edita
export default function ProductoForm({ producto, onGuardar, onCerrar }) {
  const [datos, setDatos] = useState({ ...vacio, ...producto });
  const [errores, setErrores] = useState({});
  const [errorGuardar, setErrorGuardar] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const campo = (name) => ({
    name,
    value: datos[name],
    isInvalid: Boolean(errores[name]),
    onChange: ({ target }) => setDatos((prev) => ({ ...prev, [name]: target.value })),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    const nombre = datos.nombre.trim();
    setErrorGuardar(null);
    setGuardando(true);
    try {
      await onGuardar({
        nombre,
        categoria: datos.categoria,
        precio: Number(datos.precio),
        imagen: datos.imagen.trim() || `https://placehold.co/600x600/8a5a3b/f3ecdd?text=${encodeURIComponent(nombre)}`,
        descripcion: datos.descripcion.trim(),
      });
      onCerrar();
    } catch {
      setErrorGuardar("No pudimos guardar el producto. Intentá de nuevo.");
      setGuardando(false);
    }
  };

  return (
    <Modal show onHide={onCerrar} centered>
      <Form noValidate onSubmit={handleSubmit}>
        <Modal.Header closeButton closeLabel="Cerrar">
          <Modal.Title>{producto ? "Editar producto" : "Nuevo producto"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {errorGuardar && <Alert variant="danger">{errorGuardar}</Alert>}
          <Form.Group className="mb-3" controlId="nombre">
            <Form.Label>Nombre</Form.Label>
            <Form.Control {...campo("nombre")} />
            <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="categoria">
            <Form.Label>Categoría</Form.Label>
            <Form.Select {...campo("categoria")}>
              <option value="">Elegí una…</option>
              {categorias.map((c) => <option key={c}>{c}</option>)}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="precio">
            <Form.Label>Precio</Form.Label>
            <Form.Control type="number" min="1" {...campo("precio")} />
            <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="imagen">
            <Form.Label>Enlace de la imagen (opcional)</Form.Label>
            <Form.Control type="url" {...campo("imagen")} />
            <Form.Control.Feedback type="invalid">{errores.imagen}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="descripcion">
            <Form.Label>Descripción</Form.Label>
            <Form.Control as="textarea" rows={3} {...campo("descripcion")} />
            <Form.Control.Feedback type="invalid">{errores.descripcion}</Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <button type="button" className="btn btn-sec" onClick={onCerrar}><FaTimes aria-hidden="true" /> Cancelar</button>
          <button className="btn" disabled={guardando}><FaSave aria-hidden="true" /> {guardando ? "Guardando…" : "Guardar"}</button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
