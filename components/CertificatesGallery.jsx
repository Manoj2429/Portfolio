import React, { useState } from "react";
import "./CertificatesGallery.css";

const certificates = [
  {
    img: "/DSC_0258.JPG",
    title: "International Conference Certificate",
  },
  {
    img: "/DSC_0258.JPG",
    title: "Best Paper Award",
  },
  {
    img: "/DSC_0258.JPG",
    title: "Certificate of Appreciation",
  },
];

export default function CertificatesGallery() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="cert-gallery-section">
      <h2 className="cert-gallery-heading">
        Certificates <span>Gallery</span>
      </h2>
      <div className="cert-gallery-line"></div>

      <div className="cert-gallery-wrapper">
        <button className="nav-btn left" onClick={prevSlide}>
          &#8592;
        </button>

        <div className="cert-gallery">
          {certificates.map((item, i) => (
            <div
              key={i}
              className={`cert-card ${i === index ? "active" : ""}`}
            >
              <img src={item.img} alt={item.title} />
            </div>
          ))}
        </div>

        <button className="nav-btn right" onClick={nextSlide}>
          &#8594;
        </button>
      </div>
    </section>
  );
}
