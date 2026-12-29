import { useState, useEffect } from "react";
import { fetchAPI } from "../services/api";

export const useFetch = (url) => {
  const [products, setProducts] = useState({
    data: [],
    loading: true,
    error: null,
  });

  const fetchProducts = async () => {
    try {
      const data = await fetchAPI(url);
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
  }, [url]);

  return products;
};
