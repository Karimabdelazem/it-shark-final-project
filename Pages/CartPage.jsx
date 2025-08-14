import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h2>Your cart is empty 🛒</h2>
        <p>Start shopping to add products to your cart!</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Your Cart</h2>
      <div className="row">
        {cartItems.map((p) => (
          <div className="col-md-6 mb-4" key={p.id}>
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body d-flex align-items-center">
                <img
                  src={p.thumbnail || "https://via.placeholder.com/80"}
                  alt={p.title}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    marginRight: "1rem",
                  }}
                />
                <div className="flex-grow-1">
                  <h5 className="card-title mb-1">{p.title}</h5>
                  <p className="mb-1">
                    <strong>Price:</strong> ${p.price}
                  </p>
                  <div className="mb-1 d-flex align-items-center">
                    <strong>Quantity:</strong>
                    <button
                      className="btn btn-sm btn-outline-secondary mx-2"
                      onClick={() => updateQuantity(p.id, p.quantity - 1)}
                      disabled={p.quantity <= 1}
                      title="Decrease"
                    >
                      <i className="fas fa-minus"></i>
                    </button>
                    <span>{p.quantity}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary mx-2"
                      onClick={() => updateQuantity(p.id, p.quantity + 1)}
                      title="Increase"
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                  <p className="mb-1">
                    <strong>Total:</strong> ${p.price * p.quantity}
                  </p>
                </div>
                <button
                  className="btn btn-danger ms-3"
                  onClick={() => removeFromCart(p.id)}
                >
                  <i className="fas fa-trash-alt me-1"></i>Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-end mt-4">
        <h4>
          Cart Total:{" "}
          <span className="badge bg-success">
            ${cartItems.reduce((sum, p) => sum + p.price * p.quantity, 0)}
          </span>
        </h4>
        <button className="btn btn-primary mt-2">
          <i className="fas fa-credit-card me-2"></i>Checkout
        </button>
      </div>
    </div>
  );
}