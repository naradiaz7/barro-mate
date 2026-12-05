import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Col from "react-bootstrap/Col";
import Pagination from "react-bootstrap/Pagination";
import Row from "react-bootstrap/Row";
import styled from "styled-components";
import { FaSearch } from "react-icons/fa";
import { useProductos } from "../context/ProductosContext";
import Cargando from "./Cargando";
import ErrorCarga from "./ErrorCarga";
import Item from "./Item";

const POR_PAGINA = 6;

const Buscador = styled.label`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  max-width: 420px;
  margin-bottom: 1.2rem;
  padding: 0.7rem 1.2rem;
  background: var(--card);
  border-radius: 999px;
  box-shadow: inset 4px 5px 10px var(--lo), inset -4px -5px 10px var(--hi);

  &:focus-within {
    outline: 2px solid var(--yerba);
  }
  input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
  }
`;

// Ignora mayúsculas y tildes: "ceramica" encuentra "Cerámica"
const normalizar = (texto) => texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function ItemListContainer({ titulo }) {
  const { productos, cargando, error, cargarProductos } = useProductos();
  const [params, setParams] = useSearchParams();
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);
  const cat = params.get("cat") || "Todos";

  if (cargando) return <Cargando texto="Cargando productos…" />;
  if (error) return <ErrorCarga mensaje={error} onReintentar={cargarProductos} />;

  const categorias = ["Todos", ...new Set(productos.map((p) => p.categoria))];
  const texto = normalizar(busqueda.trim());
  const filtrados = productos.filter(
    (p) => (cat === "Todos" || p.categoria === cat) && normalizar(p.nombre).includes(texto)
  );
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const actual = Math.min(pagina, totalPaginas);
  const visibles = filtrados.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA);

  const elegirCategoria = (c) => {
    setPagina(1);
    setParams(c === "Todos" ? {} : { cat: c });
  };

  const irAPagina = (n) => {
    setPagina(n);
    window.scrollTo({ top: 0 });
  };

  return (
    <section>
      <h2>{titulo}</h2>
      <Buscador>
        <FaSearch aria-hidden="true" />
        <input
          type="search"
          placeholder="Buscar productos…"
          aria-label="Buscar productos"
          value={busqueda}
          onChange={(e) => { setBusqueda(e.target.value); setPagina(1); }}
        />
      </Buscador>
      <div className="chips">
        {categorias.map((c) => (
          <button key={c} className={`chip ${c === cat ? "on" : ""}`} onClick={() => elegirCategoria(c)}>{c}</button>
        ))}
      </div>
      {visibles.length === 0 && <p className="estado">No encontramos productos.</p>}
      <Row xs={1} sm={2} lg={3} className="g-4">
        {visibles.map((p) => <Col key={p.id}><Item {...p} /></Col>)}
      </Row>
      {totalPaginas > 1 && (
        <Pagination className="justify-content-center mt-4" aria-label="Páginas del catálogo">
          <Pagination.Prev disabled={actual === 1} onClick={() => irAPagina(actual - 1)} />
          {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
            <Pagination.Item key={n} active={n === actual} onClick={() => irAPagina(n)}>{n}</Pagination.Item>
          ))}
          <Pagination.Next disabled={actual === totalPaginas} onClick={() => irAPagina(actual + 1)} />
        </Pagination>
      )}
    </section>
  );
}
