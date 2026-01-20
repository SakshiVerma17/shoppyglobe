// Import useState hook for managing search input state
import { useState } from "react";

// Import ProductItem component to display each product
import ProductItem from "../components/ProductItem";

// Import custom hook for fetching products from API
import useFetchProducts from "../hooks/useFetchProducts";

function Home() {
  const { products, loading, error } = useFetchProducts();
  const [search, setSearch] = useState("");

    // Filter products based on search input
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

    // Show loading message while fetching products
          if (loading)
            return (
            <div className="loader-wrapper">
            <div className="loader"></div>
                <p>Loading products...</p>
            </div>
          );

     // Show error message if API request fails

  if (error) return <p>Failed to load products.</p>;

  return (
    <div className="page">
      <h2>Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

       <div className="product-grid">
          {/* Check if filtered products exist */}
           {filteredProducts.length > 0 ? (
           filteredProducts.map(product => (
           <ProductItem key={product.id} product={product} />
             ))
          ) : (
            // Message shown when no products match search

          <p className="no-results">No products found</p>
         )}
       </div>
     </div>
  );
}

// Export Home component
export default Home;
