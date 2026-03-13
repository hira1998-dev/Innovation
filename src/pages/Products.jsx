import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext.js";
import "./product.css";

export default function Products() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="products-container container">
      <div className="products-header">
        <h2>Our Products</h2>
        <p>Explore our carefully curated collection</p>
      </div>
      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <div className="product-image">
              <img src={p.image} alt={p.name} />
            </div>
            <div className="product-info">
              <h3>{p.name}</h3>
              <p className="description">{p.description}</p>
              <div className="product-footer">
                <div className="product-price">${p.price.toFixed(2)}</div>
                <div className="product-actions">
                  <Link to={`/products/${p.id}`} className="details-link">View</Link>
                  <button onClick={() => addToCart(p)}>Add</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
