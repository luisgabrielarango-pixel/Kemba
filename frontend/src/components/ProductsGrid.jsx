import React, { useState, useEffect } from 'react';
import './ProductsGrid.css';

const ProductsGrid = ({ title = "Favoritos Kemba", apiEndpoint = "/api/products" }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Productos de ejemplo (simulando datos del API)
  const mockProducts = [
    {
      id: 1,
      name: "Royal Canin Medium Adult",
      brand: "Royal Canin",
      price: 158178,
      originalPrice: 173610,
      discount: 10,
      image: "🐕",
      rating: 4.8,
      reviews: 156,
      isNew: false,
      sizes: ["4 KG", "15 KG"]
    },
    {
      id: 2,
      name: "Smartbones Pollo Mini X 8",
      brand: "Smartbones", 
      price: 18360,
      originalPrice: 20400,
      discount: 10,
      image: "🦴",
      rating: 4.6,
      reviews: 123,
      isNew: false,
      sizes: ["8 unidades"]
    },
    {
      id: 3,
      name: "Kong Classic Rojo",
      brand: "Kong",
      price: 32900,
      originalPrice: 36900,
      discount: 11,
      image: "🎾",
      rating: 4.8,
      reviews: 267,
      isNew: true,
      sizes: ["S", "M", "L"]
    },
    {
      id: 4,
      name: "Pro Plan Gato Adulto",
      brand: "Pro Plan",
      price: 124900,
      originalPrice: 139900,
      discount: 11,
      image: "🐱",
      rating: 4.7,
      reviews: 145,
      isNew: false,
      sizes: ["3 KG", "7.5 KG"]
    }
  ];

  useEffect(() => {
    // Simular carga de datos
    setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="rating-stars">
        {'★'.repeat(fullStars)}
        {hasHalfStar && '☆'}
        {'☆'.repeat(emptyStars)}
      </div>
    );
  };

  if (loading) {
    return (
      <section className="products-section">
        <div className="products-container">
          <h2>{title}</h2>
          <div className="products-loading">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="product-skeleton">
                <div className="skeleton-image"></div>
                <div className="skeleton-content">
                  <div className="skeleton-line"></div>
                  <div className="skeleton-line short"></div>
                  <div className="skeleton-line"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="products-section">
      <div className="products-container">
        <div className="section-header">
          <h2>{title}</h2>
          <div className="nav-controls">
            <button className="nav-arrow left">❮</button>
            <button className="nav-arrow right">❯</button>
          </div>
        </div>

        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              {product.isNew && <div className="badge new-badge">NUEVO</div>}
              {product.discount > 0 && (
                <div className="badge discount-badge">{product.discount}%</div>
              )}
              
              <div className="product-image">
                <span className="product-emoji">{product.image}</span>
                <div className="product-overlay">
                  <button className="quick-view-btn">Vista Rápida</button>
                </div>
              </div>

              <div className="product-info">
                <div className="product-brand">{product.brand}</div>
                <h3 className="product-name">{product.name}</h3>
                
                <div className="product-rating">
                  {renderStars(product.rating)}
                  <span className="rating-count">({product.reviews})</span>
                </div>

                <div className="product-pricing">
                  <div className="current-price">{formatPrice(product.price)}</div>
                  {product.originalPrice > product.price && (
                    <div className="original-price">{formatPrice(product.originalPrice)}</div>
                  )}
                </div>

                {/* Selector de tamaños */}
                <div className="size-selector">
                  {product.sizes.map((size, index) => (
                    <button 
                      key={index} 
                      className={`size-btn ${index === 0 ? 'active' : ''}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <button className="add-to-cart-btn">
                  Agregar al carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsGrid;
