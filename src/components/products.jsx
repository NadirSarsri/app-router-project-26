import { Outlet, Link } from "react-router-dom";

const products = [
  { id: 1, name: "Ecran" },
  { id: 2, name: "Souris" },
  { id: 3, name: "Stylet" },
];
const Products = () => {
  return (
    <>
      <h1>Products</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
      {/* zone pour afficher le composant fils */}
      <Outlet />
    </>
  );
};

export default Products;
