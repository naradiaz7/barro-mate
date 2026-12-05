import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import Alert from "react-bootstrap/Alert";
import Form from "react-bootstrap/Form";
import styled from "styled-components";
import { FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import Cargando from "../components/Cargando";
import Seo from "../components/Seo";

const Tarjeta = styled.section`
  max-width: 440px;
  margin: 0 auto;
  padding: 2rem;
  background: var(--card);
  border-radius: var(--r);
  box-shadow: 10px 14px 26px -10px var(--sh), inset -6px -8px 14px var(--lo), inset 6px 8px 14px var(--hi);
`;

const mensajes = {
  "auth/invalid-credential": "El correo o la contraseña no son correctos.",
  "auth/user-not-found": "El correo o la contraseña no son correctos.",
  "auth/wrong-password": "El correo o la contraseña no son correctos.",
  "auth/email-already-in-use": "Ya existe una cuenta con ese correo.",
  "auth/invalid-email": "El correo no es válido.",
  "auth/weak-password": "La contraseña tiene que tener al menos 6 caracteres.",
  "auth/too-many-requests": "Hubo demasiados intentos. Esperá unos minutos y probá de nuevo.",
  "auth/network-request-failed": "No hay conexión. Revisá tu internet e intentá de nuevo.",
  "auth/operation-not-allowed": "El acceso con correo no está habilitado en Firebase.",
  "auth/configuration-not-found": "El acceso con correo no está habilitado en Firebase.",
};

// Login y registro comparten el mismo formulario
export default function Acceso({ registro = false }) {
  const { usuario, cargando, login, registrar } = useAuth();
  const { state } = useLocation();
  const [datos, setDatos] = useState({ email: "", password: "", repetir: "" });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  if (cargando) return <Cargando />;
  if (usuario) return <Navigate to={state?.desde || "/admin"} replace />;

  const titulo = registro ? "Crear cuenta" : "Iniciar sesión";
  const handleChange = ({ target }) => setDatos((prev) => ({ ...prev, [target.name]: target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (registro && datos.password !== datos.repetir) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setError(null);
    setEnviando(true);
    try {
      await (registro ? registrar : login)(datos.email, datos.password);
    } catch (err) {
      setError(mensajes[err.code] || "No pudimos completar la operación. Intentá de nuevo.");
      setEnviando(false);
    }
  };

  return (
    <Tarjeta>
      <Seo titulo={titulo} descripcion="Accedé a tu cuenta de Barro Mate." />
      <h2>{titulo}</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control type="email" name="email" autoComplete="email" required value={datos.email} onChange={handleChange} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password" name="password" required minLength={6}
            autoComplete={registro ? "new-password" : "current-password"}
            value={datos.password} onChange={handleChange}
          />
        </Form.Group>
        {registro && (
          <Form.Group className="mb-3" controlId="repetir">
            <Form.Label>Repetir contraseña</Form.Label>
            <Form.Control type="password" name="repetir" autoComplete="new-password" required value={datos.repetir} onChange={handleChange} />
          </Form.Group>
        )}
        <button className="btn btn-grande w-100" disabled={enviando}>
          {registro ? <FaUserPlus aria-hidden="true" /> : <FaSignInAlt aria-hidden="true" />}
          {enviando ? "Enviando…" : titulo}
        </button>
      </Form>
      <p className="mt-3">
        {registro ? "¿Ya tenés cuenta? " : "¿No tenés cuenta? "}
        <Link to={registro ? "/login" : "/registro"} state={state}>{registro ? "Iniciá sesión" : "Registrate"}</Link>
      </p>
    </Tarjeta>
  );
}
