import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from './Toast';
import './ProductReviews.css';

const ProductReviews = ({ product }) => {
  const { state, actions } = useApp();
  const { showSuccess, showError } = useToast();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 0,
    comment: ''
  });
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStarClick = (rating) => {
    setReviewForm(prev => ({
      ...prev,
      rating
    }));
  };

  const handleStarHover = (rating) => {
    setHoveredRating(rating);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!state.isAuthenticated) {
      showError('Debes iniciar sesión para dejar una reseña');
      return;
    }

    if (reviewForm.rating === 0) {
      showError('Por favor selecciona una calificación');
      return;
    }

    if (!reviewForm.comment.trim()) {
      showError('Por favor escribe un comentario');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/products/${product._id}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('kemba_token')}`
        },
        body: JSON.stringify({
          rating: reviewForm.rating,
          comment: reviewForm.comment.trim()
        })
      });

      if (response.ok) {
        showSuccess('¡Reseña agregada exitosamente!');
        setReviewForm({ rating: 0, comment: '' });
        setShowReviewForm(false);
        // Recargar el producto para mostrar la nueva reseña
        actions.loadProduct(product._id);
      } else {
        const data = await response.json();
        showError(data.message || 'Error al agregar la reseña');
      }
    } catch (error) {
      showError('Error al conectar con el servidor');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating, interactive = false, size = 'normal') => {
    return [...Array(5)].map((_, i) => {
      const starNumber = i + 1;
      const isFilled = starNumber <= (interactive ? (hoveredRating || reviewForm.rating) : rating);
      
      return (
        <span
          key={i}
          className={`star ${isFilled ? 'filled' : 'empty'} ${interactive ? 'interactive' : ''} ${size}`}
          onClick={interactive ? () => handleStarClick(starNumber) : undefined}
          onMouseEnter={interactive ? () => handleStarHover(starNumber) : undefined}
          onMouseLeave={interactive ? () => setHoveredRating(0) : undefined}
        >
          {isFilled ? '★' : '☆'}
        </span>
      );
    });
  };

  const averageRating = product.rating?.average || 0;
  const reviewCount = product.reviews?.length || 0;

  return (
    <div className="product-reviews">
      <div className="reviews-header">
        <h3>Reseñas del Producto</h3>
        <div className="rating-summary">
          <div className="average-rating">
            <div className="stars-display">
              {renderStars(averageRating)}
            </div>
            <span className="rating-text">
              {averageRating > 0 
                ? `${averageRating.toFixed(1)} de 5 estrellas` 
                : 'Sin calificaciones aún'
              }
            </span>
            <span className="review-count">
              ({reviewCount} {reviewCount === 1 ? 'reseña' : 'reseñas'})
            </span>
          </div>
          
          {state.isAuthenticated && (
            <button 
              className="add-review-btn"
              onClick={() => setShowReviewForm(!showReviewForm)}
            >
              {showReviewForm ? 'Cancelar' : 'Escribir Reseña'}
            </button>
          )}
        </div>
      </div>

      {/* Formulario de nueva reseña */}
      {showReviewForm && (
        <div className="review-form">
          <h4>Escribir una reseña</h4>
          <form onSubmit={handleSubmitReview}>
            <div className="rating-input">
              <label>Calificación:</label>
              <div className="stars-input">
                {renderStars(reviewForm.rating, true, 'large')}
              </div>
            </div>
            
            <div className="comment-input">
              <label htmlFor="comment">Comentario:</label>
              <textarea
                id="comment"
                value={reviewForm.comment}
                onChange={(e) => setReviewForm(prev => ({
                  ...prev,
                  comment: e.target.value
                }))}
                placeholder="Comparte tu experiencia con este producto..."
                maxLength={500}
                rows={4}
              />
              <div className="char-count">
                {reviewForm.comment.length}/500 caracteres
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn"
                onClick={() => setShowReviewForm(false)}
              >
                Cancelar
              </button>
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting || reviewForm.rating === 0}
              >
                {isSubmitting ? 'Publicando...' : 'Publicar Reseña'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de reseñas */}
      <div className="reviews-list">
        {reviewCount === 0 ? (
          <div className="no-reviews">
            <p>Ninguna persona lo ha calificado aún</p>
            {!state.isAuthenticated && (
              <p className="login-prompt">
                <a href="#" onClick={(e) => {
                  e.preventDefault();
                  // Aquí puedes abrir el modal de login
                }}>
                  Inicia sesión
                </a> para ser el primero en dejar una reseña
              </p>
            )}
          </div>
        ) : (
          product.reviews?.map((review) => (
            <div key={review._id} className="review-item">
              <div className="review-header">
                <div className="reviewer-info">
                  <span className="reviewer-name">
                    {review.user?.firstName} {review.user?.lastName}
                  </span>
                  <div className="review-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <span className="review-date">
                  {formatDate(review.createdAt)}
                </span>
              </div>
              
              <div className="review-content">
                <p>{review.comment}</p>
              </div>
              
              {review.isVerifiedPurchase && (
                <div className="verified-badge">
                  ✓ Compra verificada
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductReviews;
