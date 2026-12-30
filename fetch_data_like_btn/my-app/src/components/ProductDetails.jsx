import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useState } from "react";

export const ProductDetails = () => {
  const { id } = useParams();
  const [carts, setCarts] = useState([])
  const products = useFetch(`/products/${id}`);

  const handleCart = (id)=>{
    if(carts.includes(id)){
        setCarts(carts.filter((item)=>item !== id))
    } else{
        setCarts([...carts, id])
    }
  }

  if (products.loading) return <h1>Loading..</h1>;
  if (products.error) return <h1>error..</h1>;

  return (
    <>
      <p>category: {products.data.category}</p>
      <img src={products.data.image} width="150" />
      <h2>Title:{products.data.title}</h2>
      <p>Description: {products.data.description}</p>
      <h3>Price: ₹{products.data.price}</h3>
      <p>Rate: {products.data.rating.rate}</p>
      <p>Count: {products.data.rating.count}</p>
      <button onClick={()=>handleCart(products.data.id)}>
        {carts.includes(products.data.id) ? "Added successful 👍🏻" : "🛒Add to Cart"}
      </button>
    </>
  );
};
