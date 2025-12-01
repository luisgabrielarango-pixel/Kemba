import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Información de la empresa */}
          <div className="footer-section">
            <h3>KEMBA</h3>
            <p>Tu tienda de confianza para el cuidado y bienestar de tu mascota</p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">📺</a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div className="footer-section">
            <h4>Enlaces Rápidos</h4>
            <ul className="footer-links">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#productos">Productos</a></li>
              <li><a href="#categorias">Categorías</a></li>
              <li><a href="#ofertas">Ofertas</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>

          {/* Categorías populares */}
          <div className="footer-section">
            <h4>Categorías Populares</h4>
            <ul className="footer-links">
              <li><a href="#alimento">Alimento</a></li>
              <li><a href="#juguetes">Juguetes</a></li>
              <li><a href="#accesorios">Accesorios</a></li>
              <li><a href="#farmapet">Farmapet</a></li>
              <li><a href="#higiene">Cuidado e Higiene</a></li>
            </ul>
          </div>

          {/* Información de contacto */}
          <div className="footer-section">
            <h4>Contáctanos</h4>
            <div className="contact-info">
              <p>📍 Calle 123 #45-67, Bogotá, Colombia</p>
              <p>📞 +57 (1) 234-5678</p>
              <p>✉️ info@kemba.com.co</p>
              <p>🕒 Lun - Vie: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="footer-divider"></div>

        {/* Copyright y políticas */}
        <div className="footer-bottom">
          <div className="copyright">
            <p>&copy; 2025 KEMBA. Todos los derechos reservados.</p>
          </div>
          <div className="policies">
            <a href="#privacy">Política de Privacidad</a>
            <span>|</span>
            <a href="#terms">Términos y Condiciones</a>
            <span>|</span>
            <a href="#shipping">Envíos y Devoluciones</a>
          </div>
        </div>

        {/* Métodos de pago */}
        <div className="payment-methods">
          <h5>Métodos de Pago Aceptados</h5>
          <div className="payment-icons">
            <span className="payment-icon">💳</span>
            <span className="payment-icon">🏦</span>
            <span className="payment-icon">📱</span>
            <span className="payment-icon">💰</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
