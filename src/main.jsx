import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { SearchProvider } from "./context/SearchContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { DeliveryProvider } from "./context/DeliveryContext.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./components/Navbar.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <SearchProvider>
      <CartProvider>
        <DeliveryProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </DeliveryProvider>
      </CartProvider>
    </SearchProvider>
  </ThemeProvider>
);
