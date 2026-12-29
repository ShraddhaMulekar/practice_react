import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export const FetchData = () => {
  const [products, setProducts] = useState({
    data: [],
    loading: true,
    error: null,
  });

  const {id} = useParams()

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

  const handleDetailButton = ()=>{
    console.log("button clicked")
  }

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
                <Link to={`/product/${product.id}`} >More Detail</Link>
                <hr />
                <br />
            </div>
        </div>
      ))}
    </>
  );
};
