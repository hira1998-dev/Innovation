import { Link } from "react-router-dom";
import { products } from "../data/products";
import catImg1 from "../Imege/image1.jpg";
import catImg2 from "../Imege/img11.jpg";
import catImg3 from "../Imege/img3.jpg";
import promoImg1 from "../Imege/Men's Powerlook Fashion_.jpg";
import promoImg2 from "../Imege/img4.jpg";
import "./home.css";

export default function Home() {
  const hero = products[0];

  const categories = [
    { name: "Apparel", image: catImg1 },
    { name: "Footwear", image: catImg2 },
    { name: "Accessories", image: catImg3 },
  ];

  const promos = [
    { title: "Summer Sale", discount: "50% OFF", image: promoImg1 },
    { title: "New Arrivals", discount: "Shop Now", image: promoImg2 },
  ];

  return (
    <div className="container">
      <section className="hero">
        <img className="hero-image" src={catImg2} alt="Hero" />
        <div className="hero-cta">
          <h1>Shop the Best Picks</h1>
          <p className="muted">Discover curated styles & everyday essentials.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            <Link to="/products"><button>Shop All</button></Link>
            <Link to={`/products/${hero.id}`}><button className="secondary">View Featured</button></Link>
          </div>
        </div>
      </section>

      <section className="featured">
        <h2>Featured Products</h2>
        <div className="featured-grid">
          {products.map((p) => (
            <Link to={`/products/${p.id}`} className="featured-card" key={p.id}>
              <img src={p.image} alt={p.name} className="featured-image" />
              <div className="featured-info">
                <h3>{p.name}</h3>
                <p className="price">${p.price.toFixed(2)}</p>
                <button>View</button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link to="/products" className="category-card" key={cat.name} style={{ backgroundImage: `url(${cat.image})` }}>
              <div className="category-overlay">
                <h3>{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="promotions">
        <h2>Special Offers</h2>
        <div className="promo-grid">
          {promos.map((promo) => (
            <Link to="/products" className="promo-card" key={promo.title} style={{ backgroundImage: `url(${promo.image})` }}>
              <div className="promo-content">
                <h3>{promo.title}</h3>
                <span className="badge">{promo.discount}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="gallery">
        <h2>Browse All</h2>
        <div className="gallery">
          {products.map((p) => (
            <Link to={`/products/${p.id}`} className="gallery-item" key={p.id}>
              <img src={p.image} alt={p.name} className="gallery-img" />
              <div className="overlay">
                <div className="title">{p.name}</div>
                <div className="price">${p.price.toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
