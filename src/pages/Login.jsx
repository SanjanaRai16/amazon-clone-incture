import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import Loader from "../components/Loader.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useSearch();
  const { mode } = useTheme();
  const navigate = useNavigate();

 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  
    const timer = setTimeout(() => setLoading(false), 500);

   
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(savedUser);
      navigate("/"); 
    }

    return () => clearTimeout(timer);
  }, [setUser, navigate]);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter both email and password!");
      return;
    }
    setUser(email);

   
    localStorage.setItem("user", email);

    navigate("/");
  };

  if (loading) return <Loader />;

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-sm-10 col-md-6 col-lg-4">
        <div
          className={`card p-4 shadow-sm ${
            mode === "dark" ? "bg-dark text-light" : "bg-white text-dark"
          }`}
        >
          <h4 className="mb-3">Sign-In</h4>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Email or mobile phone number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn btn-warning w-100" onClick={handleLogin}>
            Sign-In
          </button>
       
        </div>
      </div>
    </div>
  );
}
