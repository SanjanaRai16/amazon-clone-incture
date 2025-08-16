import React, { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import Select from "react-select";
import countryList from "react-select-country-list";

export default function DeliverToDropdown() {
  const [country, setCountry] = useState({ value: "IN", label: "🇮🇳 India" });
  const options = countryList()
    .getData()
    .map((c) => ({
      value: c.value,
      label: `${getFlagEmoji(c.value)} ${c.label}`,
    }));

  function getFlagEmoji(countryCode) {
    return countryCode
      .toUpperCase()
      .replace(/./g, (char) =>
        String.fromCodePoint(127397 + char.charCodeAt())
      );
  }

  return (
    <div className="d-flex align-items-center mx-3" style={{ minWidth: "180px" }}>
      <FaMapMarkerAlt className="me-2" />
      <div style={{ flex: 1 }}>
        <small className="d-block" style={{ fontSize: "12px" }}>
          Deliver to
        </small>
        <Select
          value={country}
          onChange={(selected) => setCountry(selected)}
          options={options}
          styles={{
            control: (base) => ({
              ...base,
              minHeight: "28px",
              height: "28px",
              fontSize: "12px",
            }),
            indicatorsContainer: (base) => ({
              ...base,
              height: "28px",
            }),
            dropdownIndicator: (base) => ({
              ...base,
              padding: "0 4px",
            }),
            valueContainer: (base) => ({
              ...base,
              padding: "0 4px",
            }),
          }}
        />
      </div>
    </div>
  );
}
