import { useSelector, useDispatch } from "react-redux";
import { removeFromCart , selectCartTotal} from "../redux/cartSlice";
import { useState } from "react";
import { createPortal } from "react-dom";


function Cart() {
  const totalAmount = useSelector(selectCartTotal);
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="page">
      <h2>Your Cart</h2>

      {cartItems.length === 0 && <p>Your cart is empty.</p>}

      <div className="cart-grid">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.thumbnail} alt={item.title} className="cart-image" />

            <div className="cart-info">
              <h4>{item.title}</h4>
              <p>Price: ₹ {item.price}</p>
              <p>Quantity: {item.quantity}</p>

              <button onClick={() => dispatch(removeFromCart(item.id))}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

         {cartItems.length > 0 && (
            <div className="cart-total">
           <h3>Total: ₹ {totalAmount.toFixed(2)}</h3>
           </div>
          )}


      {cartItems.length > 0 && (
        <div className="checkout-wrapper">
          <button className="checkout-btn" onClick={() => setShowMessage(true)}>
            Checkout
          </button>
        </div>
      )}
{showMessage &&
  createPortal(
    <div className="overlay">
      <div className="checkout-card">
        <h3>Order Placed Successfully 🎉</h3>
        <p>Thank you for shopping with ShoppyGlobe</p>
        <button onClick={() => setShowMessage(false)}>Close</button>
      </div>
    </div>,
    document.body
  )
}

    </div>
  );
}

export default Cart;
