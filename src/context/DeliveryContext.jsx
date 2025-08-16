
import { createContext, useContext, useState, useEffect } from "react";

const DeliveryContext = createContext();

export function DeliveryProvider({ children }) {
  const [country, setCountry] = useState(() => {
    const saved = localStorage.getItem("deliveryCountry");
    return saved ? JSON.parse(saved) : { value: "IN", label: "🇮🇳 India" };
  });

  useEffect(() => {
    localStorage.setItem("deliveryCountry", JSON.stringify(country));
  }, [country]);

  const changeCountry = (newCountry) => {
    if (newCountry) setCountry(newCountry);
  };

  return (
    <DeliveryContext.Provider value={{ country, changeCountry }}>
      {children}
    </DeliveryContext.Provider>
  );
}

export const useDelivery = () => useContext(DeliveryContext);
