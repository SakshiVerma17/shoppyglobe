import { Link } from "react-router-dom";

function Checkout() {
  return (
    <div className="checkout-page">
      <div className="checkout-card">
        <h2>Order Placed Successfully 🎉</h2>
        <p>Thank you for shopping with ShoppyGlobe</p>

        <Link to="/">
          <button className="checkout-btn">Continue Shopping</button>
        </Link>
      </div>
    </div>
  );
}

export default Checkout;
