import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext.js";
import "./product.css";

export default function Product() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useContext(CartContext);

  if (!product) {
    return (
      <div className="container">
        <div className="not-found">
          <h2>Product Not Found</h2>
          <p><Link to="/products">Back to Products</Link></p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/products" className="back-link">← Back to Products</Link>
      <div className="product-detail">
        <div className="detail-image-wrapper">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
          </div>
        </div>
        <div className="detail-content">
          <h1>{product.name}</h1>
          <p className="detail-description">{product.description}</p>
          
          <div className="detail-specs">
            <div className="spec-item">
              <span className="spec-label">Price</span>
              <span className="spec-value price">${product.price.toFixed(2)}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Availability</span>
              <span className="spec-value">In Stock</span>
            </div>
          </div>

          <div className="detail-actions">
            <div className="quantity-selector">
              <label>Quantity:</label>
              <input type="number" min="1" defaultValue="1" />
            </div>
            <button className="add-to-cart-btn" onClick={() => addToCart(product)}>Add to Cart</button>
          </div>

          <div className="detail-features">
            <h3>Features</h3>
            <ul>
              <li>Premium quality materials</li>
              <li>Comfortable fit</li>
              <li>Long-lasting durability</li>
              <li>Modern design</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
