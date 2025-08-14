import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    // Add login logic here
    alert("Logged in!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #6dd5ed 0%, #2193b0 100%)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "2rem",
          borderRadius: "10px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.1)",
          minWidth: "320px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            color: "#2193b0",
          }}
        >
          Login
        </h2>
        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="username"
            style={{ display: "block", marginBottom: ".5rem" }}
          >
            Username:
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: ".5rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="password"
            style={{ display: "block", marginBottom: ".5rem" }}
          >
            Password:
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: ".5rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>
        <div style={{ textAlign: "right", marginBottom: "1rem" }}>
          <Link
            to="/forgot-password"
            style={{
              color: "#2193b0",
              textDecoration: "underline",
              fontSize: "0.95rem",
            }}
          >
            Forgot Password?
          </Link>
        </div>
        {error && (
          <div
            style={{
              color: "red",
              marginBottom: "1rem",
              textAlign: "center",
            }}
          >
            {error}
          </div>
        )}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: ".75rem",
            background: "#2193b0",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "background 0.2s",
            marginBottom: "1rem",
          }}
        >
          Login
        </button>
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: "0.95rem" }}>Don't have an account? </span>
          <Link
            to="/register"
            style={{
              color: "#2193b0",
              fontWeight: "bold",
              textDecoration: "underline",
            }}
          >
            Register
          </Link>
        </div>
      </form>
    </div>
  );
}