// Import useEffect and useState hooks from React
import { useEffect, useState } from "react";

// Custom hook to fetch product list
function useFetchProducts() {
    // State to store fetched products
  const [products, setProducts] = useState([]);

    // State to track loading status
  const [loading, setLoading] = useState(true);

    // State to track error during fetch
  const [error, setError] = useState(false);

    // useEffect runs once when component using this hook mounts
  useEffect(() => {
    fetch("https://dummyjson.com/products")  // API fetching
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);    // Empty dependency array ensures it runs only once


  return { products, loading, error };
}

// Export custom hook
export default useFetchProducts;
