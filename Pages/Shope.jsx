import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Toast from "../component/Toast";
import "./Shope.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=27')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1800);
  };

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-success" style={{ width: "4rem", height: "4rem" }} role="status"></div>
        <h4 className="mt-3">Loading products...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Products</h1>
      <Toast message="Product added to cart!" show={showToast} />
      <div className="row">
        {products.map(p => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div
              className="card h-100 shadow-sm border-0 rounded-4 product-card"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/product/${p.id}`)}
            >
              <img
                src={p.thumbnail}
                className="card-img-top"
                alt={p.title}
                style={{ height: "220px", objectFit: "cover", borderRadius: "1rem 1rem 0 0" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text text-truncate">{p.description}</p>
                <p className="card-text mb-2">
                  <span className="badge bg-primary fs-6">${p.price}</span>
                </p>
                <div className="mt-auto d-flex gap-2">
                  <button className="btn btn-success w-50" onClick={e => { e.stopPropagation(); handleAddToCart(p); }}>
                    <i className="fas fa-cart-plus me-2"></i>Add to Cart
                  </button>
                  <button className="btn btn-outline-info w-50">
                    <i className="fas fa-eye me-2"></i>View Product
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
