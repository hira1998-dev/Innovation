import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext.js";
import "./Header.css";

export default function Header() {
  const { itemsCount } = useContext(CartContext);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">Shop Management</div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart" className="cart-pill">{`Cart (${itemsCount})`}</Link>
        </nav>
      </div>
    </header>
  );
}