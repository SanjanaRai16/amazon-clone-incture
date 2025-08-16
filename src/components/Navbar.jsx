import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaShoppingCart, FaSun, FaMoon, FaMapMarkerAlt } from "react-icons/fa";
import { useSearch } from "../context/SearchContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useDelivery } from "../context/DeliveryContext.jsx";
import Select from "react-select";
import countryList from "react-select-country-list";
import "./Navbar.css";

export default function Navbar() {
  const { search, setSearch, category, setCategory, user } = useSearch();
  const { cart } = useCart();
  const { mode, toggle } = useTheme();
  const { country, changeCountry } = useDelivery();

  const [showCategories, setShowCategories] = useState(false);

  const categories = useMemo(
    () => ["All", "Electronics", "Books", "Fashion", "Home", "Appliances", "Sports", "Tools"],
    []
  );

  const countryOptions = useMemo(() => {
    return countryList()
      .getData()
      .map((c) => ({
        value: c.value,
        label: `${getFlagEmoji(c.value)} ${c.label}`,
      }));
  }, []);

  function getFlagEmoji(countryCode) {
    return countryCode
      .toUpperCase()
      .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt()));
  }

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        mode === "dark" ? "navbar-dark bg-dark" : "navbar-light bg-light"
      } px-3`}
    >
    
      <Link className="navbar-brand" to="/">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          alt="Amazon"
          style={{ height: "40px" }}
        />
      </Link>


      <div className="d-flex align-items-center mx-3" style={{ minWidth: "180px" }}>
        <FaMapMarkerAlt className="me-2" />
        <div style={{ flex: 1 }}>
          <small className="d-block" style={{ fontSize: "12px" }}>Deliver to</small>
          <Select
            value={country}
            onChange={changeCountry}
            options={countryOptions}
            styles={{
              control: (base) => ({ ...base, minHeight: "28px", height: "28px", fontSize: "12px" }),
              indicatorsContainer: (base) => ({ ...base, height: "28px" }),
              dropdownIndicator: (base) => ({ ...base, padding: "0 4px" }),
              valueContainer: (base) => ({ ...base, padding: "0 4px" }),
            }}
          />
        </div>
      </div>

      <div className="input-group mx-3 flex-grow-1">
        <div className="input-group-prepend">
          <button
            className="btn btn-outline-secondary dropdown-toggle"
            type="button"
            onClick={() => setShowCategories(!showCategories)}
          >
            {category || "All"}
          </button>
          {showCategories && (
            <div className="category-dropdown shadow p-2 position-absolute bg-white">
              {categories.map((cat) => (
                <div
                  key={cat}
                  className="category-item px-2 py-1"
                  onClick={() => {
                    setCategory(cat === "All" ? "" : cat);
                    setShowCategories(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {cat}
                </div>
              ))}
            </div>
          )}
        </div>
        <input
          type="text"
          className="form-control"
          placeholder="Search Amazon"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn btn-warning">
          <FaSearch />
        </button>
      </div>


      <Link to="/login" className="nav-link mx-2 text-decoration-none">
        <small>Hello, {user || "Sign in"}</small>
        <strong className="d-block">Account & Lists</strong>
      </Link>


      <Link to="/cart" className="nav-link mx-2 text-decoration-none position-relative">
        <FaShoppingCart size={20} />
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {cart.length}
        </span>
        <span className="d-none d-lg-inline ms-1">Cart</span>
      </Link>

 
      <button className="btn btn-outline-secondary ms-2" onClick={toggle}>
        {mode === "dark" ? <FaSun /> : <FaMoon />}
      </button>
    </nav>
  );
}
