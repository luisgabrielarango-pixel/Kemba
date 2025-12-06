import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Auth from './Auth';
import { useToast } from './Toast';
import './Checkout.css';

const Checkout = ({ isOpen, onClose }) => {
  const { state, actions } = useApp();
  const { showSuccess, showError } = useToast();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [step, setStep] = useState('review'); // review, shipping, payment, confirmation
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Colombia'
  });
  const [paymentMethod, setPaymentMethod] = useState('card');

  const cartTotal = state.cart.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);

  const shippingCost = cartTotal > 100000 ? 0 : 15000; // Envío gratis por compras mayores a $100,000
  const finalTotal = cartTotal + shippingCost;

  const handleProceedToPayment = () => {
    if (!state.isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    if (state.cart.length === 0) {
      showError('El carrito está vacío');
      return;
    }

    setStep('shipping');
  };

  const handleShippingNext = () => {
    // Validar información de envío
    const requiredFields = ['fullName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'];
    const missingFields = requiredFields.filter(field => !shippingInfo[field].trim());

    if (missingFields.length > 0) {
      showError('Por favor completa todos los campos requeridos');
      return;
    }

    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    try {
      // Aquí iría la lógica para procesar el pedido
      showSuccess('¡Pedido realizado exitosamente!');
      actions.clearCart();
      onClose();
      setStep('review');
    } catch (error) {
      showError('Error al procesar el pedido');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(price);
  };

  if (!isOpen) return null;

  return (
    <div className="checkout-overlay">
      <div className="checkout-modal">
        <div className="checkout-header">
          <h2>Finalizar Compra</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="checkout-steps">
          <div className={`step ${step === 'review' ? 'active' : ''}`}>1. Revisar</div>
          <div className={`step ${step === 'shipping' ? 'active' : ''}`}>2. Envío</div>
          <div className={`step ${step === 'payment' ? 'active' : ''}`}>3. Pago</div>
        </div>

        <div className="checkout-content">
          {/* Paso 1: Revisar carrito */}
          {step === 'review' && (
            <div className="review-step">
              <h3>Revisar tu pedido</h3>
              
              {!state.isAuthenticated && (
                <div className="auth-warning">
                  <p>⚠️ Debes iniciar sesión para continuar con la compra</p>
                </div>
              )}

              <div className="cart-items">
                {state.cart.map((item) => (
                  <div key={item.product._id} className="checkout-item">
                    <img src={item.product.images[0]?.url} alt={item.product.name} />
                    <div className="item-details">
                      <h4>{item.product.name}</h4>
                      <p>Cantidad: {item.quantity}</p>
                      <p className="item-price">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Envío:</span>
                  <span>{shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>{formatPrice(finalTotal)}</span>
                </div>
              </div>

              <button 
                className="proceed-btn"
                onClick={handleProceedToPayment}
              >
                {state.isAuthenticated ? 'Proceder al Pago' : 'Iniciar Sesión para Continuar'}
              </button>
            </div>
          )}

          {/* Paso 2: Información de envío */}
          {step === 'shipping' && (
            <div className="shipping-step">
              <h3>Información de Envío</h3>
              
              <div className="shipping-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName">Nombre Completo *</label>
                    <input
                      type="text"
                      id="fullName"
                      value={shippingInfo.fullName}
                      onChange={(e) => setShippingInfo(prev => ({
                        ...prev,
                        fullName: e.target.value
                      }))}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      value={shippingInfo.email}
                      onChange={(e) => setShippingInfo(prev => ({
                        ...prev,
                        email: e.target.value
                      }))}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Teléfono *</label>
                    <input
                      type="tel"
                      id="phone"
                      value={shippingInfo.phone}
                      onChange={(e) => setShippingInfo(prev => ({
                        ...prev,
                        phone: e.target.value
                      }))}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address">Dirección *</label>
                  <input
                    type="text"
                    id="address"
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo(prev => ({
                      ...prev,
                      address: e.target.value
                    }))}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">Ciudad *</label>
                    <input
                      type="text"
                      id="city"
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo(prev => ({
                        ...prev,
                        city: e.target.value
                      }))}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="state">Departamento *</label>
                    <input
                      type="text"
                      id="state"
                      value={shippingInfo.state}
                      onChange={(e) => setShippingInfo(prev => ({
                        ...prev,
                        state: e.target.value
                      }))}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="zipCode">Código Postal *</label>
                    <input
                      type="text"
                      id="zipCode"
                      value={shippingInfo.zipCode}
                      onChange={(e) => setShippingInfo(prev => ({
                        ...prev,
                        zipCode: e.target.value
                      }))}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="step-actions">
                <button 
                  className="back-btn"
                  onClick={() => setStep('review')}
                >
                  Volver
                </button>
                <button 
                  className="next-btn"
                  onClick={handleShippingNext}
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          {/* Paso 3: Método de pago */}
          {step === 'payment' && (
            <div className="payment-step">
              <h3>Método de Pago</h3>
              
              <div className="payment-methods">
                <div className="payment-option">
                  <input
                    type="radio"
                    id="card"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <label htmlFor="card">
                    <span className="payment-icon">💳</span>
                    Tarjeta de Crédito/Débito
                  </label>
                </div>
                
                <div className="payment-option">
                  <input
                    type="radio"
                    id="pse"
                    name="payment"
                    value="pse"
                    checked={paymentMethod === 'pse'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <label htmlFor="pse">
                    <span className="payment-icon">🏦</span>
                    PSE (Transferencia Bancaria)
                  </label>
                </div>
                
                <div className="payment-option">
                  <input
                    type="radio"
                    id="cash"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <label htmlFor="cash">
                    <span className="payment-icon">💵</span>
                    Pago Contra Entrega
                  </label>
                </div>
              </div>

              <div className="order-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Envío:</span>
                  <span>{shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>{formatPrice(finalTotal)}</span>
                </div>
              </div>

              <div className="step-actions">
                <button 
                  className="back-btn"
                  onClick={() => setStep('shipping')}
                >
                  Volver
                </button>
                <button 
                  className="place-order-btn"
                  onClick={handlePlaceOrder}
                >
                  Realizar Pedido
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal de autenticación */}
      {showAuthModal && (
        <Auth 
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {
            setShowAuthModal(false);
            setStep('shipping');
          }}
        />
      )}
    </div>
  );
};

export default Checkout;
