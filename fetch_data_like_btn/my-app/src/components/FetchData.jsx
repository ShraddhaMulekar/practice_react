import { useEffect, useState } from "react";

export const FetchData = () => {
  const [products, setProducts] = useState({
    data: [],
    loading: true,
    error: null,
  });

  const fetchProducts = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts({
        data: data,
        loading: false,
        error: null,
      });
    } catch (error) {
      setProducts({
        data: [],
        loading: false,
        error: error.message,
      });
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDetailButton = (id)=>{
    console.log({id})
  }

  if (products.loading) return <h1>Loading..</h1>;
  if (products.error) return <h1>Error here..</h1>;

  return (
    <>
      {products?.data?.map((product) => (
        <card key={product.id}>
          <h3>{product.category}</h3>
          <img src={product.image} alt={product.id} />
          <p>{product.title}</p>
          <p>₹{product.price}</p>
          <button onClick={handleDetailButton}>More Detail</button>
        </card>
      ))}
    </>
  );
};
