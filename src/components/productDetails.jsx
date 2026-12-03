import { useParams } from "react-router-dom";
const ProductDetails = () => {
  const { id } = useParams();
  return (
    <>
      <h2>Details du produit #{id} </h2>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ex aperiam aut
        officiis deserunt odio esse harum laboriosam minima illum impedit quidem
        debitis quae aliquam officia tempora cupiditate temporibus, molestiae
        corporis!
      </p>
    </>
  );
};

export default ProductDetails;
