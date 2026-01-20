// Import useDispatch hook to dispatch Redux actions
import { useDispatch } from "react-redux";

// Import addToCart action from cart slice
import { addToCart } from "../redux/cartSlice";

// Import Link for navigation to product detail page
import { Link } from "react-router-dom";

// Import useState for UI state (toast + button click state)
import { useState } from "react";

// ProductItem component receives product data via props
function ProductItem({ product }) {
  const dispatch = useDispatch();

  // State to control toast message visibility
  const [showToast, setShowToast] = useState(false);

  // State to track if product is already added (for button color change)
  const [added, setAdded] = useState(false);

  // Function to handle Add to Cart button click
  const handleAddToCart = () => {
    dispatch(addToCart(product)); // Add product to Redux cart
    setShowToast(true);           // Show toast message
    setAdded(true);               // Change button style on click

    // Hide toast after 2 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  return (
    <>
      <div className="product-card">

        {/* Product image */}
        <img src={product.thumbnail} alt={product.title} />

        {/* Product title with link to detail page */}
        <h3>
          <Link to={`/product/${product.id}`}>
            {product.title}
          </Link>
        </h3>

        {/* Product price */}
        <p>₹ {product.price}</p>

        {/* Add to Cart button (style changes after click) */}
        <button
          className={added ? "add-btn added" : "add-btn"}
          onClick={handleAddToCart}
          disabled={added} // Prevent adding same item repeatedly
        >
          {added ? "Added" : "Add to Cart"}
        </button>
      </div>

      {/* Toast message shown when product is added */}
      {showToast && (
        <div className="cart-toast">
          ✅ Product added to cart
        </div>
      )}
    </>
  );
}

// Export ProductItem component
export default ProductItem;
