import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from './Toast';
import Auth from './Auth';
import Checkout from './Checkout';
import UserProfile from './UserProfile';
import './Header.css';

const Header = () => {
  const { state, actions } = useApp();
  const { showSuccess } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Función para cerrar sesión con confirmación
  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que deseas cerrar sesión?')) {
      actions.logout();
      setShowUserMenu(false);
      showSuccess('Sesión cerrada correctamente');
    }
  };
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  // Manejar búsqueda con sugerencias
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.length >= 2) {
        actions.searchSuggestions(searchQuery);
        setShowSuggestions(true);
      } else {
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, actions]);

  // Cerrar sugerencias y menús al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      actions.updateFilters({ search: searchQuery.trim(), page: 1 });
      actions.loadProducts({ ...state.filters, search: searchQuery.trim(), page: 1 });
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    actions.updateFilters({ search: suggestion, page: 1 });
    actions.loadProducts({ ...state.filters, search: suggestion, page: 1 });
    setShowSuggestions(false);
  };

  const cartItemsCount = state.cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Barra de búsqueda */}
        <div className="search-container" ref={searchRef}>
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">
              🔍
            </button>
          </form>
          
          {/* Sugerencias de búsqueda */}
          {showSuggestions && state.searchSuggestions.length > 0 && (
            <div className="search-suggestions">
              {state.searchSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  🔍 {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navegación horizontal */}
        <div className="horizontal-nav">
          {/* Botón Categorías */}
          <div className="categories-dropdown">
            <button className="nav-btn categories-btn">
              📋 Categorías
            </button>
            <div className="dropdown-menu">
              {state.categories.map((category) => (
                <button
                  key={category._id}
                  className="dropdown-item"
                  onClick={() => {
                    actions.updateFilters({ category: category.name, page: 1 });
                    actions.loadProducts({ ...state.filters, category: category.name, page: 1 });
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Selector de mascotas */}
          <div className="animal-filter">
            <select
              value={state.filters.animal}
              onChange={(e) => {
                const animal = e.target.value;
                actions.updateFilters({ animal, page: 1 });
                actions.loadProducts({ ...state.filters, animal, page: 1 });
              }}
              className="nav-btn animal-select"
            >
              <option value="">Todas las mascotas</option>
              <option value="Perro">🐕 Perros</option>
              <option value="Gato">🐱 Gatos</option>
              <option value="Ave">🐦 Aves</option>
              <option value="Pez">🐠 Peces</option>
              <option value="Reptil">🦎 Reptiles</option>
              <option value="Roedor">🐹 Roedores</option>
            </select>
          </div>

          {/* Botones Premium */}
          <button className="nav-btn membership-btn">
            ⭐ Membresía
          </button>
          <button className="nav-btn vip-btn">
            👑 VIP
          </button>
        </div>

        {/* Carrito y usuario */}
        <div className="header-actions">
          {/* Carrito */}
          <button 
            className="cart-btn"
            onClick={() => actions.toggleCart()}
          >
            🛒
            {cartItemsCount > 0 && (
              <span className="cart-count">{cartItemsCount}</span>
            )}
          </button>

          {/* Usuario */}
          <div className="user-actions">
            {state.isAuthenticated ? (
              <div className="user-menu" ref={userMenuRef}>
                <button 
                  className="user-btn"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  👤 {state.user?.name}
                </button>
                {showUserMenu && (
                  <div className="user-dropdown">
                    <div className="user-info">
                      <span className="user-name">{state.user?.name}</span>
                      <span className="user-email">{state.user?.email}</span>
                    </div>
                    <div className="user-menu-items">
                      <button 
                        className="menu-item"
                        onClick={() => {
                          setShowUserProfile(true);
                          setShowUserMenu(false);
                        }}
                      >
                        👤 Mi Perfil
                      </button>
                      <button className="menu-item">📦 Mis Pedidos</button>
                      <button className="menu-item">❤️ Favoritos</button>
                      <button className="menu-item">⚙️ Configuración</button>
                      <hr className="menu-divider" />
                      <button 
                        className="menu-item logout"
                        onClick={handleLogout}
                      >
                        🚪 Cerrar Sesión
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-dropdown">
                <button className="auth-main-btn">
                  👤 Ingresar
                </button>
                <div className="auth-dropdown-menu">
                  <button 
                    className="auth-dropdown-item login-item"
                    onClick={() => {
                      setAuthMode('login');
                      setShowAuthModal(true);
                    }}
                  >
                    Iniciar sesión
                  </button>
                  <button 
                    className="auth-dropdown-item register-item"
                    onClick={() => {
                      setAuthMode('register');
                      setShowAuthModal(true);
                    }}
                  >
                    Crear cuenta
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Carrito lateral */}
      {state.cartOpen && (
        <div className="cart-sidebar">
          <div className="cart-overlay" onClick={() => actions.toggleCart()}></div>
          <div className="cart-content">
            <div className="cart-header">
              <h3>Carrito de Compras</h3>
              <button 
                className="close-cart"
                onClick={() => actions.toggleCart()}
              >
                ✕
              </button>
            </div>
            
            <div className="cart-items">
              {state.cart.length === 0 ? (
                <p className="empty-cart">Tu carrito está vacío</p>
              ) : (
                <>
                  {state.cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} className="cart-item-image" />
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p className="cart-item-brand">{item.brand}</p>
                        <div className="cart-item-controls">
                          <button 
                            onClick={() => actions.updateCartQuantity(item.id, item.quantity - 1)}
                            className="quantity-btn"
                          >
                            -
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button 
                            onClick={() => actions.updateCartQuantity(item.id, item.quantity + 1)}
                            className="quantity-btn"
                          >
                            +
                          </button>
                        </div>
                        <div className="cart-item-price">
                          {item.originalPrice && item.discount > 0 && (
                            <div className="cart-price-info">
                              <span className="original-price-small">{formatPrice(item.originalPrice)}</span>
                              <span className="discount-label">-{item.discount}%</span>
                            </div>
                          )}
                          <div className="final-price">{formatPrice(item.price * item.quantity)}</div>
                        </div>
                      </div>
                      <button 
                        className="remove-item"
                        onClick={() => actions.removeFromCart(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                  
                  <div className="cart-total">
                    <strong>Total: {formatPrice(cartTotal)}</strong>
                  </div>
                  
                  <div className="cart-actions">
                    <button 
                      className="checkout-btn"
                      onClick={() => setShowCheckout(true)}
                    >
                      Proceder al Pago
                    </button>
                    <button 
                      className="clear-cart-btn"
                      onClick={() => actions.clearCart()}
                    >
                      Vaciar Carrito
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Autenticación */}
      <Auth 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />

      {/* Modal de Checkout */}
      <Checkout 
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
      />

      {/* Modal de Perfil de Usuario */}
      <UserProfile 
        isOpen={showUserProfile}
        onClose={() => setShowUserProfile(false)}
      />
    </header>
  );
};

export default Header;
