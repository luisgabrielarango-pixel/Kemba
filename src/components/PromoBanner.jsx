import React, { useState, useEffect } from 'react';
import './PromoBanner.css';

const PromoBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      title: '¡Bienvenido a Kemba!',
      subtitle: 'Todo para tu mascota en un solo lugar',
      description: 'Encuentra los mejores productos para el cuidado y bienestar de tu compañero fiel',
      image: '/banner1.jpg',
      cta: 'Ver Productos',
      color: 'var(--kemba-green)'
    },
    {
      id: 2,
      title: 'Ofertas Especiales',
      subtitle: 'Hasta 30% de descuento',
      description: 'En productos seleccionados de alimento y accesorios',
      image: '/banner2.jpg',
      cta: 'Ver Ofertas',
      color: 'var(--kemba-orange)'
    },
    {
      id: 3,
      title: 'Nuevos Productos',
      subtitle: 'Lo último en cuidado pet',
      description: 'Descubre las novedades en juguetes, alimentos y accesorios',
      image: '/banner3.jpg',
      cta: 'Explorar',
      color: 'var(--kemba-light-green)'
    }
  ];

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [banners.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <section className="promo-banner">
      <div className="banner-container">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`banner-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ '--banner-color': banner.color }}
          >
            <div className="banner-content">
              <div className="banner-text">
                <h1 className="banner-title">{banner.title}</h1>
                <h2 className="banner-subtitle">{banner.subtitle}</h2>
                <p className="banner-description">{banner.description}</p>
                <button className="banner-cta">{banner.cta}</button>
              </div>
              <div className="banner-image">
                <div className="image-placeholder">
                  🐕 🐱 🐦
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Controles de navegación */}
        <button className="banner-nav prev" onClick={prevSlide}>
          &#8249;
        </button>
        <button className="banner-nav next" onClick={nextSlide}>
          &#8250;
        </button>

        {/* Indicadores */}
        <div className="banner-indicators">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
