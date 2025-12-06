import React, { useState, useEffect } from 'react';
import { useToast } from './Toast';
import Modal from './Modal';
import Loading from './Loading';
import ProductReviews from './ProductReviews';
import { useApp } from '../context/AppContext';
import './ProductDetail.css';

const ProductDetail = ({ product, isOpen, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [activeTab, setActiveTab] = useState('description');
  const [productWithReviews, setProductWithReviews] = useState(product);
  const { actions } = useApp();
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    if (product && isOpen) {
      loadProductReviews();
    }
  }, [product, isOpen]);

  const loadProductReviews = async () => {
    try {
      const response = await fetch(`/api/products/${product._id}/reviews`);
      if (response.ok) {
        const reviewsData = await response.json();
        setProductWithReviews({
          ...product,
          reviews: reviewsData.reviews,
          rating: {
            average: reviewsData.reviews.reduce((acc, review) => acc + review.rating, 0) / reviewsData.reviews.length || 0,
            count: reviewsData.reviews.length
          }
        });
      }
    } catch (error) {
      console.error('Error loading reviews:', error);
      setProductWithReviews(product);
    }
  };

  if (!product) return null;

  const handleAddToCart = () => {
    if (product.stock < quantity) {
      showError('No hay suficiente stock disponible');
      return;
    }

    actions.addToCart({
      id: product._id,
      name: product.name,
      price: selectedVariant ? selectedVariant.price : product.price,
      image: product.images?.[0]?.url || `https://picsum.photos/400/400?random=${product._id}`,
      brand: product.brand,
      variant: selectedVariant?.name,
      quantity: quantity
    });
    
    showSuccess(`${quantity} x ${product.name} agregado al carrito`);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const renderStars = (rating) => {
    return '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="large"
      className="product-detail-modal"
    >
      <div className="product-detail">
        <div className="product-detail__images">
          <div className="product-detail__main-image">
            <img
              src={product.images?.[selectedImage]?.url || `https://picsum.photos/500/500?random=${product._id}`}
              alt={product.name}
            />
            {product.discount && (
              <div className="product-detail__discount">
                -{product.discount}%
              </div>
            )}
          </div>
          
          {product.images && product.images.length > 1 && (
            <div className="product-detail__thumbnails">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  className={`product-detail__thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={image.url} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail__info">
          <div className="product-detail__header">
            <h1 className="product-detail__title">{product.name}</h1>
            <div className="product-detail__brand">{product.brand}</div>
            
            <div className="product-detail__rating">
              <span className="stars">{renderStars(product.rating || 4.5)}</span>
              <span className="rating-count">({product.reviewCount || 0} reseñas)</span>
            </div>
          </div>

          <div className="product-detail__pricing">
            <div className="product-detail__price">
              {product.discount ? (
                <>
                  <span className="current-price">
                    {formatPrice(product.price * (1 - product.discount / 100))}
                  </span>
                  <span className="original-price">
                    {formatPrice(product.price)}
                  </span>
                </>
              ) : (
                <span className="current-price">
                  {formatPrice(selectedVariant ? selectedVariant.price : product.price)}
                </span>
              )}
            </div>
          </div>

          {product.variants && product.variants.length > 0 && (
            <div className="product-detail__variants">
              <h3>Variantes disponibles:</h3>
              <div className="variants-grid">
                {product.variants.map((variant, index) => (
                  <button
                    key={index}
                    className={`variant-option ${selectedVariant === variant ? 'active' : ''}`}
                    onClick={() => setSelectedVariant(variant)}
                  >
                    <span className="variant-name">{variant.name}</span>
                    <span className="variant-price">{formatPrice(variant.price)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="product-detail__quantity">
            <label>Cantidad:</label>
            <div className="quantity-controls">
              <button
                className="quantity-btn"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="quantity-display">{quantity}</span>
              <button
                className="quantity-btn"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
            <span className="stock-info">
              {product.stock} disponibles
            </span>
          </div>

          <button
            className="product-detail__add-to-cart btn btn--primary btn--large"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
          </button>

          <div className="product-detail__tabs">
            <div className="tab-buttons">
              <button
                className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                onClick={() => setActiveTab('description')}
              >
                Descripción
              </button>
              <button
                className={`tab-btn ${activeTab === 'specifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('specifications')}
              >
                Especificaciones
              </button>
              <button
                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reseñas
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'description' && (
                <div className="product-detail__description">
                  <p>{product.description}</p>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="product-detail__specifications">
                  {product.specifications ? (
                    <ul>
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <li key={key}>
                          <strong>{key}:</strong> {value}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No hay especificaciones disponibles.</p>
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="product-detail__reviews">
                  <ProductReviews 
                    product={productWithReviews}
                    onReviewAdded={loadProductReviews}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ProductDetail;
