function CartItem({ item, onRemove }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h4>{item.title}</h4>
      <p>Price: ₹ {item.price}</p>
      <p>Quantity: {item.quantity}</p>

      <button onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;
