import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc, writeBatch } from "firebase/firestore/lite";
import { db } from "../firebase";

const ProductosContext = createContext();
const coleccion = collection(db, "productos");

export const useProductos = () => useContext(ProductosContext);

export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarProductos = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const { docs } = await getDocs(coleccion);
      const lista = docs.map((d) => ({ ...d.data(), id: d.id }));
      setProductos(lista.sort((a, b) => a.nombre.localeCompare(b.nombre)));
    } catch {
      setError("No pudimos cargar los productos. Revisá tu conexión e intentá de nuevo.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  const agregarProducto = async (datos) => {
    await addDoc(coleccion, datos);
    await cargarProductos();
  };

  const editarProducto = async (id, datos) => {
    await updateDoc(doc(coleccion, id), datos);
    await cargarProductos();
  };

  const eliminarProducto = async (id) => {
    await deleteDoc(doc(coleccion, id));
    await cargarProductos();
  };

  // Carga inicial del catálogo a partir de public/productos.json
  const cargarEjemplos = async () => {
    const res = await fetch("/productos.json");
    if (!res.ok) throw new Error("No se pudo leer el catálogo de ejemplo");
    const lote = writeBatch(db);
    (await res.json()).forEach(({ id, ...datos }) => lote.set(doc(coleccion, String(id)), datos));
    await lote.commit();
    await cargarProductos();
  };

  return (
    <ProductosContext.Provider
      value={{ productos, cargando, error, cargarProductos, agregarProducto, editarProducto, eliminarProducto, cargarEjemplos }}
    >
      {children}
    </ProductosContext.Provider>
  );
}
