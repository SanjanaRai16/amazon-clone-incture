import React, { useState } from "react";
import { useSearch } from "../context/SearchContext.jsx";

export default function FilterBar() {
  const { category, setCategory, setPriceRange } = useSearch();
  const categories = ["All", "Electronics", "Books", "Fashion", "Home", "Appliances", "Sports", "Tools"];
  const [selectedPrice, setSelectedPrice] = useState("All");

  const handlePriceChange = (value) => {
    setSelectedPrice(value);
    switch (value) {
      case "0-25":
        setPriceRange([0, 25]);
        break;
      case "25-50":
        setPriceRange([25, 50]);
        break;
      case "50-100":
        setPriceRange([50, 100]);
        break;
      case "100+":
        setPriceRange([100, Infinity]);
        break;
      default:
        setPriceRange([0, Infinity]);
    }
  };

  return (
    <div className="d-flex flex-wrap gap-2 mb-3">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`btn ${category === cat ? "btn-primary" : "btn-outline-secondary"}`}
          onClick={() => setCategory(cat === "All" ? "" : cat)}
        >
          {cat}
        </button>
      ))}

      <select
        className="form-select w-auto"
        value={selectedPrice}
        onChange={(e) => handlePriceChange(e.target.value)}
      >
        <option value="All">All Prices</option>
        <option value="0-25">Under $25</option>
        <option value="25-50">$25 - $50</option>
        <option value="50-100">$50 - $100</option>
        <option value="100+">$100+</option>
      </select>
    </div>
  );
}
