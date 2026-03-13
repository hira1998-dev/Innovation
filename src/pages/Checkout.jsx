import { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext.js";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, total, clearCart } = useContext(CartContext);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    // simple demo: in real app you'd call an API
    alert(`Order placed for ${name}. Total: $${total.toFixed(2)}`);
    clearCart();
    navigate('/');
  }

  if (cart.length === 0) return <div style={{ padding: 20 }}>Your cart is empty</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 480 }}>
        <div>
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required style={{ width: "100%" }} />
        </div>
        <div>
          <label>Address</label>
          <textarea value={address} onChange={(e) => setAddress(e.target.value)} required style={{ width: "100%" }} />
        </div>
        <h3>Total: ${total.toFixed(2)}</h3>
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}
