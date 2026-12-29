import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

export const FetchData = () => {
  const products = useFetch("/products");

  if (products.loading) return <h1>Loading..</h1>;
  if (products.error) return <h1>Error here..</h1>;

  return (
    <>
      {products?.data?.map((product) => (
        <div key={product.id} className="flex flex-row">
          <div>
            <h3>{product.category}</h3>
            <img src={product.image} alt={product.id} className="w-70 h-70" />
            <p>{product.title}</p>
            <p>₹{product.price}</p>
            <Link to={`/product/${product.id}`}>More Detail</Link>
            <hr />
            <br />
          </div>
        </div>
      ))}
    </>
  );
};
