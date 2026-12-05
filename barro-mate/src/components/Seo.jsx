import { Helmet } from "react-helmet-async";

export default function Seo({ titulo, descripcion }) {
  return (
    <Helmet>
      <title>{`${titulo} | Barro Mate`}</title>
      <meta name="description" content={descripcion} />
    </Helmet>
  );
}
