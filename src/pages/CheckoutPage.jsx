import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import Loader from "../components/Loader.jsx";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { mode } = useTheme(); 
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const handleConfirmOrder = () => {
    if (!name || !address || !city || !pin) {
      setError("Please fill all fields!");
      return;
    }
    alert("✅ Order placed successfully!");
    clearCart();
    navigate("/");
  };

  const cardClass = mode === "dark" ? "bg-dark text-light" : "bg-white text-dark";

  if (cart.length === 0) {
    return (
      <div className={`text-center py-5 ${mode === "dark" ? "text-light" : ""}`}>
        <h4>Your Cart is Empty</h4>
      </div>
    );
  }
const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500); 
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;
  return (
    <div className="container mt-4">
      <h3>Checkout</h3>
      <div className="row">
   
        <div className="col-md-6">
          <div className={`${cardClass} card p-3 mb-3`}>
            <h5>Shipping Details</h5>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  backgroundColor: mode === "dark" ? "#2a2a2a" : "#fff",
                  color: mode === "dark" ? "#f1f1f1" : "#111",
                  borderColor: mode === "dark" ? "#444" : "#ced4da",
                }}
              />
            </div>
            <div className="mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                style={{
                  backgroundColor: mode === "dark" ? "#2a2a2a" : "#fff",
                  color: mode === "dark" ? "#f1f1f1" : "#111",
                  borderColor: mode === "dark" ? "#444" : "#ced4da",
                }}
              />
            </div>
            <div className="mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{
                  backgroundColor: mode === "dark" ? "#2a2a2a" : "#fff",
                  color: mode === "dark" ? "#f1f1f1" : "#111",
                  borderColor: mode === "dark" ? "#444" : "#ced4da",
                }}
              />
            </div>
            <div className="mb-2">
              <input
                type="number"
                className="form-control"
                placeholder="Pin Code"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                maxLength={6}
                style={{
                  backgroundColor: mode === "dark" ? "#2a2a2a" : "#fff",
                  color: mode === "dark" ? "#f1f1f1" : "#111",
                  borderColor: mode === "dark" ? "#444" : "#ced4da",
                }}
              />
            </div>

            <button
              className="btn btn-success w-100 mt-2"
              onClick={handleConfirmOrder}
            >
              Confirm Order
            </button>
          </div>
        </div>

      
        <div className="col-md-6">
          <div className={`${cardClass} card p-3`}>
            <h5>Order Summary</h5>
            <ul className="list-group list-group-flush mb-3">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className={`list-group-item d-flex justify-content-between align-items-center ${
                    mode === "dark" ? "bg-dark text-light border-secondary" : ""
                  }`}
                >
                  <span>
                    {item.title} <small>x {item.quantity || 1}</small>
                  </span>
                  <strong>${(item.price * (item.quantity || 1)).toFixed(2)}</strong>
                </li>
              ))}
            </ul>
            <hr className={mode === "dark" ? "border-light" : ""} />
            <div className="d-flex justify-content-between h5">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
