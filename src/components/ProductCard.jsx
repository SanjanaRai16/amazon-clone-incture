import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>
      <div className="product-info">
        <h6 className="product-title">{product.title}</h6>
        <div className="product-rating text-warning mb-1">
          {"⭐".repeat(Math.floor(product.rating))}
          <span className="text-muted ms-1">({product.reviews})</span>
        </div>
        <div className="product-price mb-2">${product.price.toFixed(2)}</div>
        <button
          className="btn btn-primary w-100"
          style={{
    backgroundColor: "#FFD814",
    borderColor: "#FCD200",
    color: "#111",
    borderRadius: "20px",
    padding: "10px 0",
    fontSize: "16px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.15)"
  }}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
