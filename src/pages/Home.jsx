
import React, { useEffect, useState } from "react";
import Banner from "../components/Banner.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";
import { useSearch } from "../context/SearchContext.jsx";
import FilterBar from "../components/FilterBar.jsx";
import Loader from "../components/Loader.jsx";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { search, category, priceRange, user, setUser } = useSearch(); 
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); 
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  const handleLogout = () => {
    localStorage.removeItem("user"); 
    setUser(null); 
    navigate("/login"); 
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = category && category !== "All" ? p.category === category : true;
    const matchesSearch = search ? p.title.toLowerCase().includes(search.toLowerCase()) : true;
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];

    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="container mt-3">
      
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Welcome, {user || "Guest"} 👋</h5>
        {user && (
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>

      <Banner />
      <FilterBar />
      <div className="row g-3">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="col-6 col-md-4 col-lg-3">
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <div className="text-center py-5">No products found.</div>
        )}
      </div>
    </div>
  );
}
