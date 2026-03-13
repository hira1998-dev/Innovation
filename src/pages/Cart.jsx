import { useContext } from "react";
import { CartContext } from "../contexts/CartContext.js";
import { Link, useNavigate } from "react-router-dom";
import "./cart.css";

export default function Cart() {
  const { cart, updateQty, removeFromCart, total, itemsCount } = useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0)
    return (
      <div className="container">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>
            <Link to="/products">Browse products</Link>
          </p>
        </div>
      </div>
    );

  return (
    <div className="container cart-container">
      <div className="cart-header">
        <h2>Your Cart</h2>
        <p className="items-count">{itemsCount} item{itemsCount !== 1 ? 's' : ''}</p>
      </div>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="cart-item-details">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-price">${item.price.toFixed(2)}</p>
            </div>
            <div className="cart-item-controls">
              <div className="cart-quantity">
                <label>Qty:</label>
                <input type="number" value={item.qty} min={1} onChange={(e) => updateQty(item.id, Number(e.target.value))} />
              </div>
              <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h3 className="cart-total">Total: ${total.toFixed(2)}</h3>
        <button className="cart-checkout-btn" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
      </div>
    </div>
  );
}
