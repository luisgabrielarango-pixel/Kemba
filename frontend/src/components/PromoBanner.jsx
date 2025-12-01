import React, { useState, useEffect } from 'react';
import './PromoBanner.css';

const PromoBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const promos = [
    {
      id: 1,
      title: "Black Kemba",
      subtitle: "Por la compra de 2 UNIDADES en la marca",
      brand: "Royal Canin",
      discount: "50%",
      action: "¡COMPRAR!",
      background: "linear-gradient(135deg, #1a1a2e 0%, #2d5a4a 50%, #f4a261 100%)",
      image: "/images/promo-royal-canin.jpg",
      color: "white"
    },
    {
      id: 2,
      title: "Súper Ofertas",
      subtitle: "Hasta 40% de descuento en",
      brand: "Productos Seleccionados",
      discount: "40%",
      action: "Ver Ofertas",
      background: "linear-gradient(135deg, #f4a261 0%, #e76f51 100%)",
      image: "/images/promo-ofertas.jpg",
      color: "white"
    },
    {
      id: 3,
      title: "Kemba Member",
      subtitle: "Descuentos exclusivos para",
      brand: "Miembros Kemba",
      discount: "15%",
      action: "Únete Gratis",
      background: "linear-gradient(135deg, #2d5a4a 0%, #4a7c59 100%)",
      image: "/images/promo-member.jpg",
      color: "white"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % promos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [promos.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % promos.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + promos.length) % promos.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="promo-banner">
      <div className="banner-container">
        <div className="banner-content" style={{ background: promos[currentSlide].background }}>
          <div className="banner-text" style={{ color: promos[currentSlide].color }}>
            <h2 className="banner-title">{promos[currentSlide].title}</h2>
            <p className="banner-subtitle">
              {promos[currentSlide].subtitle} <strong>{promos[currentSlide].brand}</strong>
            </p>
            <div className="discount-badge">
              HASTA <span className="discount-number">{promos[currentSlide].discount}</span> DCTO
            </div>
            <button className="cta-button-banner">
              {promos[currentSlide].action}
            </button>
            <p className="banner-terms">
              Aplica TyC. Válido del 26 al 30 de noviembre de 2025 o hasta agotar existencias.
            </p>
          </div>
          
          <div className="banner-visual">
            <div className="product-showcase">
              {/* Iconos de productos flotantes */}
              <div className="floating-icon" style={{ '--delay': '0s' }}>🐕</div>
              <div className="floating-icon" style={{ '--delay': '1s' }}>🦴</div>
              <div className="floating-icon" style={{ '--delay': '2s' }}>🐱</div>
              <div className="floating-icon" style={{ '--delay': '3s' }}>🎾</div>
            </div>
          </div>
        </div>

        {/* Controles de navegación */}
        <button className="nav-btn prev-btn" onClick={prevSlide}>
          ❮
        </button>
        <button className="nav-btn next-btn" onClick={nextSlide}>
          ❯
        </button>

        {/* Indicadores de puntos */}
        <div className="banner-indicators">
          {promos.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
