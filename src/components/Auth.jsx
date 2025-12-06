import React, { useState } from 'react';
import { useToast } from './Toast';
import Modal from './Modal';
import Loading from './Loading';
import { useApp } from '../context/AppContext';
import './Auth.css';

const Auth = ({ isOpen, onClose, initialMode = 'login' }) => {
  const [mode, setMode] = useState(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  const { actions } = useApp();
  const { showSuccess, showError } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validar email
    if (!formData.email) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    // Validar contraseña
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    // Validaciones adicionales para registro
    if (mode === 'register') {
      if (!formData.firstName) {
        newErrors.firstName = 'El nombre es requerido';
      } else if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(formData.firstName)) {
        newErrors.firstName = 'El nombre solo puede contener letras y espacios';
      }
      
      if (!formData.lastName) {
        newErrors.lastName = 'El apellido es requerido';
      } else if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(formData.lastName)) {
        newErrors.lastName = 'El apellido solo puede contener letras y espacios';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Confirma tu contraseña';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden';
      }

      if (formData.phone && !/^\d{10}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Teléfono inválido (10 dígitos)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    console.log('🚀 Iniciando', mode === 'login' ? 'login' : 'registro');
    console.log('📄 Datos del formulario:', formData);

    try {
      if (mode === 'login') {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        const data = await response.json();

        if (response.ok) {
          // Guardar token y datos del usuario
          localStorage.setItem('kemba_token', data.token);
          actions.setUser(data.user);
          showSuccess(`¡Bienvenido ${data.user.firstName} ${data.user.lastName}!`);
          onClose();
          resetForm();
        } else {
          showError(data.message || 'Error al iniciar sesión');
        }
      } else {
        // Registro
        const requestData = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone
        };
        
        console.log('📤 Enviando datos de registro:', requestData);
        
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(requestData)
        });

        console.log('📨 Respuesta del servidor - Status:', response.status);
        
        const data = await response.json();
        console.log('📨 Respuesta del servidor - Data:', data);

        if (response.ok) {
          // Auto-login después del registro
          localStorage.setItem('kemba_token', data.token);
          actions.setUser(data.user);
          showSuccess(`🎉 ¡REGISTRO EXITOSO! 🎉\nBienvenido ${data.user.firstName} ${data.user.lastName}\nTu cuenta ha sido creada correctamente.`, 8000);
          console.log('✅ Usuario registrado exitosamente:', data.user);
          onClose();
          resetForm();
        } else {
          showError(data.message || 'Error al registrarse');
        }
      }
    } catch (error) {
      console.error('Error:', error);
      showError('Error de conexión. Inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
      phone: ''
    });
    setErrors({});
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    resetForm();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="small"
      className="auth-modal"
    >
      <div className="auth-container">
        <div className="auth-header">
          <h2 className="auth-title">
            {mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </h2>
          <p className="auth-subtitle">
            {mode === 'login' 
              ? 'Accede a tu cuenta de Kemba' 
              : 'Únete a la familia Kemba'
            }
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <>
              <div className="form-group">
                <label htmlFor="firstName" className="form-label">Nombre</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  placeholder="Tu nombre"
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="lastName" className="form-label">Apellido</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  placeholder="Tu apellido"
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="tu@email.com"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {mode === 'register' && (
            <div className="form-group">
              <label htmlFor="phone" className="form-label">Teléfono (opcional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="3001234567"
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="••••••••"
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {mode === 'register' && (
            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">Confirmar contraseña</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="••••••••"
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>
          )}

          <button
            type="submit"
            className="btn btn--primary btn--full"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loading size="small" color="white" />
            ) : (
              mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'
            )}
          </button>
        </form>

        <div className="auth-divider">
          <span>o</span>
        </div>

        <div className="auth-switch">
          <p>
            {mode === 'login' 
              ? '¿No tienes una cuenta?' 
              : '¿Ya tienes una cuenta?'
            }
            <button
              type="button"
              onClick={switchMode}
              className="auth-switch-btn"
            >
              {mode === 'login' ? 'Regístrate' : 'Inicia sesión'}
            </button>
          </p>
        </div>

        {mode === 'register' && (
          <div className="auth-terms">
            <p>
              Al crear una cuenta, aceptas nuestros{' '}
              <a href="#" className="auth-link">Términos de Servicio</a>
              {' '}y{' '}
              <a href="#" className="auth-link">Política de Privacidad</a>
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default Auth;
