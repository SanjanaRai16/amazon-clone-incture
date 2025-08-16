
import React from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p=>p.id===id);
  const { addToCart } = useCart();
  if(!product) return <div className="text-center py-5">Product not found.</div>;
  const similar = products.filter(p=>p.category===product.category && p.id!==product.id);

  return (
    <div className="container my-4">
      <div className="row g-4">
        <div className="col-md-5">
          <div className="card p-3 shadow-sm">
            <img src={product.image} alt={product.title} className="img-fluid"/>
          </div>
        </div>
        <div className="col-md-4">
          <h3>{product.title}</h3>
          <div className="mb-2 text-warning">⭐ {product.rating} ({product.reviews})</div>
          <div className="price h4 my-3">${product.price.toFixed(2)}</div>
          <p className="text-muted">{product.description}</p>
        </div>
        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <div className="price h5 mb-2">${product.price.toFixed(2)}</div>
            <div className="mb-2">FREE delivery</div>
            <button className="btn btn-warning w-100" onClick={()=>addToCart(product)}>Add to Cart</button>
          </div>
        </div>
      </div>

      {similar.length>0 && <div className="mt-5">
        <h5>Similar Products</h5>
        <div className="row g-3">
          {similar.map(p=>(
            <div key={p.id} className="col-sm-6 col-md-4 col-lg-3">
              <Link to={`/product/${p.id}`} className="text-decoration-none text-dark">
                <div className="card h-100 shadow-sm">
                  <img src={p.image} className="card-img-top" alt={p.title} style={{height:"150px", objectFit:"cover"}}/>
                  <div className="card-body">
                    <h6>{p.title}</h6>
                    <div className="text-warning">⭐ {p.rating}</div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>}
    </div>
  );
}
