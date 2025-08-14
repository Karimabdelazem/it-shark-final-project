import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-info" style={{ width: "4rem", height: "4rem" }} role="status"></div>
        <h4 className="mt-3">Loading product details...</h4>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container text-center mt-5">
        <h4>Product not found.</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow rounded-4">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="card-img-top"
              style={{ height: "300px", objectFit: "cover", borderRadius: "1rem 1rem 0 0" }}
            />
            <div className="card-body">
              <h3 className="card-title">{product.title}</h3>
              <p className="card-text">{product.description}</p>
              <h4 className="text-primary">${product.price}</h4>
              <p><strong>Brand:</strong> {product.brand}</p>
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Rating:</strong> {product.rating} ⭐</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}