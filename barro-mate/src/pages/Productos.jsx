import ItemListContainer from "../components/ItemListContainer";
import Seo from "../components/Seo";

export default function Productos() {
  return (
    <>
      <Seo titulo="Productos" descripcion="Catálogo de mates, bombillas, sets y cerámica artesanal." />
      <ItemListContainer titulo="Nuestros productos" />
    </>
  );
}
