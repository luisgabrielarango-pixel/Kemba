import React from 'react';
import './Header.css';
import kembaLogo from '../assets/kemba-logo.png';

const Header = ({ onLoginClick, onRegisterClick }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <img 
            src={kembaLogo} 
            alt="Kemba Pet Products Store" 
            className="logo"
          />
        </div>
        
        <nav className="nav-menu">
          <div className="nav-item dropdown">
            <a href="#perros" className="nav-link">
              🐕 Perro <span className="dropdown-arrow">▼</span>
            </a>
            <div className="dropdown-content">
              <div className="dropdown-section">
                <h4>Alimento</h4>
                <a href="#concentrado">Concentrado</a>
                <a href="#húmedo">Húmedo</a>
                <a href="#natural">Natural</a>
                <a href="#prescripcion">Prescripción Seco</a>
              </div>
              <div className="dropdown-section">
                <h4>Juguetes</h4>
                <a href="#peluches">Peluches</a>
                <a href="#interactivos">Interactivos</a>
                <a href="#mordedores">Mordedores y cuerdas</a>
                <a href="#pelotas">Pelotas y lanzadores</a>
              </div>
              <div className="dropdown-section">
                <h4>Accesorios</h4>
                <a href="#collares">Collares y bozales</a>
                <a href="#arneses">Arneses y pecheras</a>
                <a href="#comederos">Comederos y bebederos</a>
                <a href="#camas">Camas y Complementos</a>
              </div>
            </div>
          </div>
          
          <div className="nav-item dropdown">
            <a href="#gatos" className="nav-link">
              🐱 Gato <span className="dropdown-arrow">▼</span>
            </a>
            <div className="dropdown-content">
              <div className="dropdown-section">
                <h4>Alimento</h4>
                <a href="#concentrado-gato">Concentrado</a>
                <a href="#húmedo-gato">Húmedo</a>
                <a href="#natural-gato">Natural</a>
              </div>
              <div className="dropdown-section">
                <h4>Juguetes</h4>
                <a href="#interactivos-gato">Interactivos</a>
                <a href="#rascadores">Rascadores y gimnasios</a>
                <a href="#peluches-gato">Peluches</a>
              </div>
              <div className="dropdown-section">
                <h4>Accesorios</h4>
                <a href="#areneros">Areneros y palas</a>
                <a href="#comederos-gato">Comederos y bebederos</a>
                <a href="#transportadores">Guacales y maletines</a>
              </div>
            </div>
          </div>

          <div className="nav-item dropdown">
            <a href="#servicios" className="nav-link">
              Servicios <span className="dropdown-arrow">▼</span>
            </a>
            <div className="dropdown-content">
              <div className="dropdown-section">
                <h4>Servicios</h4>
                <a href="#veterinario">Veterinario en casa</a>
                <a href="#grooming">Grooming</a>
                <a href="#entrenamiento">Entrenamiento</a>
                <a href="#guarderia">Guardería</a>
              </div>
            </div>
          </div>

          <div className="nav-item">
            <a href="#promociones" className="nav-link">Promociones</a>
          </div>

          <div className="nav-item">
            <a href="#blog" className="nav-link">Blog</a>
          </div>
        </nav>
        
        <div className="search-section">
          <input 
            type="text" 
            placeholder="Buscar productos para mascotas..." 
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>

        <div className="user-section">
          <button onClick={onLoginClick} className="auth-link">Iniciar Sesión</button>
          <button onClick={onRegisterClick} className="auth-link register-btn">Registrarse</button>
          <div className="cart-icon">
            🛒
            <span className="cart-count">0</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
