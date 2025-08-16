import React from "react";
import Carousel from "react-bootstrap/Carousel";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Banner() {
  const { mode } = useTheme();

  const banners = [
    {
      src: "https://webinterpret.com/wp-content/uploads/2023/09/amazon-brand-stores-guidelines.png",
      alt: "Banner 1",
    },
    {
      src: "https://m.media-amazon.com/images/G/31/img21/Fashion/Event/AugART/Teaser/PC/revised/V1/FIle-1_PC_01.jpg",
      alt: "Banner 2",
    },
  ];

  return (
    <div className={`mb-4 ${mode === "dark" ? "bg-dark" : ""}`}>
      <Carousel
        variant={mode === "dark" ? "dark" : "light"}
        fade
        indicators={true}
        controls={true}
      >
        {banners.map((banner, idx) => (
          <Carousel.Item key={idx}>
            <img
              className="d-block w-100 rounded shadow-sm"
              src={banner.src}
              alt={banner.alt}
              style={{ objectFit: "cover", maxHeight: 360 }}
            />
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}
