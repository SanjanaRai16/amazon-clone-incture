import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import Loader from "../components/Loader.jsx";
import { useState,useEffect } from "react";
const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getTotalItems, getTotalPrice } = useCart();
  const { mode } = useTheme(); 
  const navigate = useNavigate();

  const handleCheckout = () => navigate("/checkout");

  const bgClass = mode === "dark" ? "bg-dark text-light" : "bg-white text-dark";
const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500); // simulate load
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;


  if (cart.length === 0) {
    return (
      <div className={`container py-5`}>
        <div className={`${bgClass} p-4 rounded shadow-sm text-center`}>
          <h5 className="mb-3">Your Amazon Cart is empty</h5>
          <Link to="/" className="btn btn-warning">
            Go Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row g-4">
     
        <div className="col-md-8">
          <div className={`${bgClass} p-3 rounded shadow-sm`}>
            <h4 className="mb-3">Shopping Cart</h4>
            <hr className={mode === "dark" ? "border-light" : ""} />
            {cart.map((item) => (
              <div
                key={item.id}
                className={`row align-items-center py-3 border-bottom ${
                  mode === "dark" ? "border-secondary" : ""
                }`}
              >
                <div className="col-3 col-md-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="img-fluid"
                    style={{ maxHeight: 120, objectFit: "contain" }}
                  />
                </div>
                <div className="col-9 col-md-6">
                  <div className="fw-semibold">{item.title}</div>
                  <div className="text-muted small mb-2">
                    ⭐ {Math.round(item.rating || 4.5)} • In stock
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <select
                      className="form-select form-select-sm"
                      style={{
                        width: 110,
                        backgroundColor: mode === "dark" ? "#2a2a2a" : "#fff",
                        color: mode === "dark" ? "#f1f1f1" : "#111",
                        borderColor: mode === "dark" ? "#444" : "#ced4da",
                      }}
                      value={item.qty}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                    >
                      {Array.from({ length: 10 }).map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          Qty: {i + 1}
                        </option>
                      ))}
                    </select>
                    <button
                      className="btn btn-link btn-sm text-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="col-12 col-md-4 mt-3 mt-md-0 text-md-end">
                  <div className="h6 mb-0">₹{(item.price * item.qty).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

     
        <div className="col-md-4">
          <div className={`${bgClass} p-3 rounded shadow-sm`}>
            <p className="mb-3">
              Subtotal ({getTotalItems()} items):{" "}
              <span className="fw-bold">₹{getTotalPrice().toFixed(2)}</span>
            </p>
            <button className="btn btn-warning w-100" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
