import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useState } from "react";

export const FetchData = () => {
  const [liked, setLiked] = useState([]);
  const products = useFetch("/products");

  const handleLikeBtn = (id) => {
    if (liked.includes(id)) {
      setLiked(liked.filter((item) => item !== id));
    } else {
      setLiked([...liked, id]);
    }
  };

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
            <button onClick={() => handleLikeBtn(product.id)}>
              {liked.includes(product.id) ? "❤️ Liked" : "🤍 Like"}
            </button>
            <hr />
            <br />
          </div>
        </div>
      ))}
    </>
  );
};
