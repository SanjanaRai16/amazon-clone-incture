import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);


const normalizeItem = (item) => {
  const qtyRaw = item?.qty ?? item?.quantity ?? 1;
  const qty = Number.isFinite(Number(qtyRaw)) && Number(qtyRaw) > 0 ? Number(qtyRaw) : 1;
  return { ...item, qty };
};

export const CartProvider = ({ children }) => {
  
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeItem);
    } catch {
      return [];
    }
  });


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === product.id);
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
        }
      return [...prev, { ...product, qty: 1 }];
    });
    alert(`${product.title || product.name || "Item"} added to cart`);
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const item = prev.find((i) => i.id === id);
      const next = prev.filter((i) => i.id !== id);
      if (item) alert(`${item.title || item.name || "Item"} removed from cart`);
      return next;
    });
  };

  const updateQuantity = (id, qty) => {
    const nextQty = Math.max(1, Number(qty) || 1);
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: nextQty } : i))
    );
  };

  const clearCart = () => setCart([]);

  const getTotalItems = () =>
    cart.reduce((sum, i) => sum + (Number(i.qty) || 1), 0);

  const getTotalPrice = () =>
    cart.reduce((sum, i) => sum + (Number(i.price) * (Number(i.qty) || 1)), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
