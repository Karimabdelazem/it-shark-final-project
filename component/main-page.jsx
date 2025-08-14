import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container text-center mt-5 shadow-soft" style={{ borderRadius: '1.5rem', background: 'rgba(255,255,255,0.95)' }}>
        <div
          className="spinner-border text-info"
          style={{ width: "4rem", height: "4rem" }}
          role="status"
        ></div>
        <h4 className="mt-3">Loading products...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5 shadow-soft" style={{ paddingBottom: "80px", background: 'rgba(255,255,255,0.97)', borderRadius: '1.5rem', boxShadow: '0 4px 24px rgba(0,173,247,0.07)' }}>
      <h1 className="text-center mb-4" style={{ color: '#00adf7', fontWeight: 700, letterSpacing: '0.02em' }}>Welcome to IT Sharks Final Project</h1>
      <p className="text-center mb-5 fs-5" style={{ color: '#555', fontWeight: 500 }}>
        Discover our latest products and start shopping now!
      </p>

      {/* About Section */}
      <div className="row mb-5 align-items-center" style={{ background: 'linear-gradient(90deg, #e0f7fa 0%, #b2ebf2 100%)', borderRadius: '1.2rem', boxShadow: '0 2px 12px rgba(0,173,247,0.07)', padding: '1.5rem 0.5rem' }}>
        <div className="col-md-6 d-flex align-items-center">
          <div>
            <h2 style={{ color: '#00adf7', fontWeight: 700 }}>About Us</h2>
            <p style={{ color: '#333', fontWeight: 500 }}>
              IT Sharks is your trusted partner for the latest tech products. We
              offer a wide range of electronics, gadgets, and accessories to suit
              your needs. Our mission is to provide quality products with
              excellent customer service.
            </p>
            <button
              className="btn btn-outline-primary"
              style={{ borderRadius: '2rem', fontWeight: 500 }}
              onClick={() => navigate("/about")}
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="col-md-6 text-center">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80"
            alt="About IT Sharks"
            className="img-fluid rounded-4 shadow-soft"
            style={{ maxHeight: "220px", objectFit: "cover", borderRadius: '1.2rem' }}
          />
        </div>
      </div>

      {/* Featured Products */}
      <h3 className="mb-3" style={{ color: '#00adf7', fontWeight: 700 }}>Featured Products</h3>
      <div className="row">
        {products.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div
              className="card h-100 shadow-soft border-0 rounded-4 product-card"
              style={{ cursor: "pointer", transition: "transform 0.2s", background: 'linear-gradient(120deg, #f8fafc 0%, #e0f7fa 100%)', borderRadius: '1.2rem', boxShadow: '0 2px 12px rgba(0,173,247,0.07)' }}
              onClick={() => navigate(`/product/${p.id}`)}
            >
              <img
                src={p.thumbnail}
                className="card-img-top"
                alt={p.title}
                style={{
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "1rem 1rem 0 0",
                }}
              />
              <div className="card-body">
                <h5 className="card-title" style={{ color: '#00adf7', fontWeight: 600 }}>{p.title}</h5>
                <p className="card-text text-truncate" style={{ color: '#555' }}>{p.description}</p>
                <span className="badge bg-primary fs-6" style={{ borderRadius: '1rem', fontSize: '1rem', background: '#00adf7' }}>${p.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="row mt-5 mb-4 align-items-center" style={{ background: 'linear-gradient(90deg, #e0f7fa 0%, #b2ebf2 100%)', borderRadius: '1.2rem', boxShadow: '0 2px 12px rgba(0,173,247,0.07)', padding: '1.5rem 0.5rem' }}>
        <div className="col-md-6 text-center">
          <img
            src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=400&q=80"
            alt="Contact Us"
            className="img-fluid rounded-4 shadow-soft"
            style={{ maxHeight: "220px", objectFit: "cover", borderRadius: '1.2rem' }}
          />
        </div>
        <div className="col-md-6 d-flex align-items-center">
          <div>
            <h2 style={{ color: '#00adf7', fontWeight: 700 }}>Contact Us</h2>
            <p style={{ color: '#333', fontWeight: 500 }}>
              Have questions or need support? Reach out to our team and we'll be
              happy to assist you.
            </p>
            <button
              className="btn btn-outline-success"
              style={{ borderRadius: '2rem', fontWeight: 500 }}
              onClick={() => navigate("/contact")}
            >
              Contact Page
            </button>
          </div>
        </div>
      </div>

      {/* Go to Shopping Page Button */}
      <div className="text-center mt-4">
        <button
          className="btn btn-lg btn-info shadow-soft"
          style={{ borderRadius: '2rem', fontWeight: 600, background: '#00adf7', color: '#fff', boxShadow: '0 2px 8px rgba(0,173,247,0.13)' }}
          onClick={() => navigate("/shop")}
        >
          Go to Shopping Page
        </button>
      </div>
    </div>
  );
}
