import React from 'react';
import PromoBanner from '../components/PromoBanner';
import CategoriesSection from '../components/CategoriesSection';
import ProductsGrid from '../components/ProductsGrid';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Banner de promociones */}
      <PromoBanner />
      
      {/* Sección de categorías */}
      <CategoriesSection />
      
      {/* Productos destacados */}
      <ProductsGrid title="Favoritos Kemba" />
      
      {/* Ofertas especiales */}
      <ProductsGrid title="Ofertas Especiales" />

      {/* Beneficios de comprar en Kemba */}
      <section className="benefits-section">
        <div className="container">
          <div className="benefits-content">
            <h2>Encuentra todo para tus peludos en un solo lugar</h2>
            <div className="benefits-grid">
              <div className="benefit-item">
                <div className="benefit-icon">🚚</div>
                <h3>Entregas el mismo día</h3>
                <p>Recibe tu pedido en tiempo récord</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">💳</div>
                <h3>Pago online o contra entrega</h3>
                <p>Elige la forma de pago que prefieras</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">📦</div>
                <h3>Todo lo que necesitas</h3>
                <p>Más de 1000 productos disponibles</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marcas destacadas */}
      <section className="brands-section">
        <div className="container">
          <h2>¡Más de 100 marcas disponibles!</h2>
          <div className="brands-grid">
            <div className="brand-logo">
              <span>ROYAL CANIN</span>
            </div>
            <div className="brand-logo">
              <span>Hill's</span>
            </div>
            <div className="brand-logo">
              <span>Pro Plan</span>
            </div>
            <div className="brand-logo">
              <span>Taste of the Wild</span>
            </div>
            <div className="brand-logo">
              <span>MAX</span>
            </div>
            <div className="brand-logo">
              <span>EQUILIBRIO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>¡Mantente al día con Kemba!</h2>
            <p>Recibe ofertas exclusivas y consejos para el cuidado de mascotas</p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Tu correo electrónico"
                className="newsletter-input"
              />
              <button className="newsletter-btn">Suscribirse</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
