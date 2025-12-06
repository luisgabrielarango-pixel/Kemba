import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from './Toast';
import ProductDetail from './ProductDetail';
import './ProductsGrid.css';

const ProductCard = ({ product, showDiscount = false, onProductClick }) => {
  const { actions } = useApp();
  const { showSuccess, showError } = useToast();
  
  // Debug logs (simplificados)
  // console.log('ProductCard render:', { product: product.name, hasActions: !!actions });

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      // Crear un item simple para el carrito
      const cartItem = {
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.images?.[0]?.url || '/placeholder.jpg',
        brand: product.brand || 'Sin marca'
      };
      
      // Verificar que actions existe
      if (actions && actions.addToCart) {
        actions.addToCart(cartItem);
        showSuccess(`${product.name} agregado al carrito`);
      } else {
        alert('Error: No se pudo agregar al carrito');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al agregar producto');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const discountedPrice = product.discount > 0 ? 
    product.price * (1 - product.discount / 100) : product.price;

  return (
    <div className="product-card" onClick={() => onProductClick?.(product)}>
      <div className="product-image">
        <img 
          src={product.images?.[0]?.url || `https://picsum.photos/400/400?random=${product._id}`} 
          alt={product.name}
          onError={(e) => {
            e.target.src = `https://picsum.photos/400/400?random=${Math.floor(Math.random() * 1000)}`;
          }}
        />
        {product.discount > 0 && showDiscount && (
          <div className="discount-badge">-{product.discount}%</div>
        )}
        {product.isFeatured && (
          <div className="featured-badge">Destacado</div>
        )}
        {product.isNewProduct && (
          <div className="new-badge">Nuevo</div>
        )}
      </div>
      
      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <h3 className="product-name">{product.name}</h3>
        
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <span 
              key={i} 
              className="star empty"
            >
              ☆
            </span>
          ))}
          <span className="rating-text">
            Ninguna persona lo ha calificado aún
          </span>
        </div>
        
        <div className="product-price">
          {product.discount > 0 ? (
            <>
              <span className="original-price">{formatPrice(product.price)}</span>
              <span className="discounted-price">{formatPrice(discountedPrice)}</span>
            </>
          ) : (
            <span className="current-price">{formatPrice(product.price)}</span>
          )}
        </div>
        
        <div className="product-actions">
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            style={{ opacity: product.stock <= 0 ? 0.5 : 1 }}
          >
            {product.stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
          </button>
          <div style={{ fontSize: '10px', color: '#666' }}>
            Stock: {product.stock || 0} | ID: {product._id}
          </div>
        </div>
        
        {product.stock <= product.minStock && product.stock > 0 && (
          <div className="low-stock-warning">
            ¡Últimas unidades!
          </div>
        )}
      </div>
    </div>
  );
};

const ProductsGrid = ({ 
  products = [], 
  loading = false, 
  title = '', 
  showDiscount = false 
}) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductDetail, setShowProductDetail] = useState(false);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setShowProductDetail(true);
  };

  const handleCloseDetail = () => {
    setShowProductDetail(false);
    setSelectedProduct(null);
  };

  if (loading) {
    return (
      <div className="products-grid-loading">
        <div className="loading-spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="products-grid-empty">
        <p>No se encontraron productos.</p>
      </div>
    );
  }

  return (
    <div className="products-grid-container">
      {title && <h2 className="grid-title">{title}</h2>}
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard 
            key={product._id} 
            product={product} 
            showDiscount={showDiscount}
            onProductClick={handleProductClick}
          />
        ))}
      </div>
      
      <ProductDetail 
        product={selectedProduct}
        isOpen={showProductDetail}
        onClose={handleCloseDetail}
      />
    </div>
  );
};

export default ProductsGrid;
