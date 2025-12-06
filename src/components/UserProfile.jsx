import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from './Toast';
import './UserProfile.css';

const UserProfile = ({ isOpen, onClose }) => {
  const { state, actions } = useApp();
  const { showSuccess, showError } = useToast();
  
  const [activeTab, setActiveTab] = useState('personal');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'prefiero no decir',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Colombia'
    },
    preferences: {
      petTypes: [],
      notifications: {
        email: true,
        sms: false,
        promotions: true
      }
    }
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const petTypeOptions = [
    { value: 'perro', label: 'Perro' },
    { value: 'gato', label: 'Gato' },
    { value: 'ave', label: 'Ave' },
    { value: 'pez', label: 'Pez' },
    { value: 'reptil', label: 'Reptil' },
    { value: 'roedor', label: 'Roedor' },
    { value: 'otro', label: 'Otro' }
  ];

  const genderOptions = [
    { value: 'masculino', label: 'Masculino' },
    { value: 'femenino', label: 'Femenino' },
    { value: 'otro', label: 'Otro' },
    { value: 'prefiero no decir', label: 'Prefiero no decir' }
  ];

  // Cargar datos del perfil
  useEffect(() => {
    if (isOpen && state.isAuthenticated) {
      loadUserProfile();
    }
  }, [isOpen, state.isAuthenticated]);

  const loadUserProfile = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/profile', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('kemba_token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProfileData({
          firstName: data.user.firstName || '',
          lastName: data.user.lastName || '',
          email: data.user.email || '',
          phone: data.user.phone || '',
          dateOfBirth: data.user.dateOfBirth ? data.user.dateOfBirth.split('T')[0] : '',
          gender: data.user.gender || 'prefiero no decir',
          address: {
            street: data.user.address?.street || '',
            city: data.user.address?.city || '',
            state: data.user.address?.state || '',
            zipCode: data.user.address?.zipCode || '',
            country: data.user.address?.country || 'Colombia'
          },
          preferences: {
            petTypes: data.user.preferences?.petTypes || [],
            notifications: {
              email: data.user.preferences?.notifications?.email ?? true,
              sms: data.user.preferences?.notifications?.sms ?? false,
              promotions: data.user.preferences?.notifications?.promotions ?? true
            }
          }
        });
      } else {
        showError('Error al cargar los datos del perfil');
      }
    } catch (error) {
      showError('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setProfileData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setProfileData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handlePetTypeChange = (petType) => {
    setProfileData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        petTypes: prev.preferences.petTypes.includes(petType)
          ? prev.preferences.petTypes.filter(type => type !== petType)
          : [...prev.preferences.petTypes, petType]
      }
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!profileData.firstName.trim() || !profileData.lastName.trim()) {
      showError('Nombre y apellido son requeridos');
      return;
    }

    // Validar que nombres solo contengan letras
    const nameRegex = /^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/;
    if (!nameRegex.test(profileData.firstName)) {
      showError('El nombre solo puede contener letras y espacios');
      return;
    }

    if (!nameRegex.test(profileData.lastName)) {
      showError('El apellido solo puede contener letras y espacios');
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('kemba_token')}`
        },
        body: JSON.stringify(profileData)
      });

      if (response.ok) {
        const data = await response.json();
        showSuccess('Perfil actualizado exitosamente');
        
        // Actualizar el contexto del usuario
        actions.setUser({
          ...state.user,
          ...data.user
        });
      } else {
        const errorData = await response.json();
        showError(errorData.message || 'Error al actualizar el perfil');
      }
    } catch (error) {
      showError('Error de conexión');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      showError('Todos los campos de contraseña son requeridos');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showError('Las contraseñas no coinciden');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      showError('La nueva contraseña debe tener al menos 6 caracteres');
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('kemba_token')}`
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      });

      if (response.ok) {
        showSuccess('Contraseña actualizada exitosamente');
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        const errorData = await response.json();
        showError(errorData.message || 'Error al cambiar la contraseña');
      }
    } catch (error) {
      showError('Error de conexión');
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="user-profile-overlay" onClick={onClose}>
      <div className="user-profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="profile-header">
          <h2>Mi Perfil</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="profile-tabs">
          <button 
            className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveTab('personal')}
          >
            Información Personal
          </button>
          <button 
            className={`tab-btn ${activeTab === 'address' ? 'active' : ''}`}
            onClick={() => setActiveTab('address')}
          >
            Dirección
          </button>
          <button 
            className={`tab-btn ${activeTab === 'preferences' ? 'active' : ''}`}
            onClick={() => setActiveTab('preferences')}
          >
            Preferencias
          </button>
          <button 
            className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            Cambiar Contraseña
          </button>
        </div>

        <div className="profile-content">
          {isLoading ? (
            <div className="loading-message">
              <p>Cargando datos del perfil...</p>
            </div>
          ) : (
            <>
              {/* Tab de Información Personal */}
              {activeTab === 'personal' && (
                <form onSubmit={handleSaveProfile}>
                  <div className="form-section">
                    <h3>Información Básica</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="firstName">Nombre *</label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={profileData.firstName}
                          onChange={handleInputChange}
                          required
                          maxLength={50}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="lastName">Apellido *</label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={profileData.lastName}
                          onChange={handleInputChange}
                          required
                          maxLength={50}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={profileData.email}
                          readOnly
                          className="readonly"
                        />
                        <small>El email no se puede modificar</small>
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone">Teléfono</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={profileData.phone}
                          onChange={handleInputChange}
                          placeholder="+57 300 123 4567"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="dateOfBirth">Fecha de Nacimiento</label>
                        <input
                          type="date"
                          id="dateOfBirth"
                          name="dateOfBirth"
                          value={profileData.dateOfBirth}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="gender">Género</label>
                        <select
                          id="gender"
                          name="gender"
                          value={profileData.gender}
                          onChange={handleInputChange}
                        >
                          {genderOptions.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="save-btn" disabled={isSaving}>
                    {isSaving ? 'Guardando...' : 'Guardar Cambios'}
                  </button>
                </form>
              )}

              {/* Tab de Dirección */}
              {activeTab === 'address' && (
                <form onSubmit={handleSaveProfile}>
                  <div className="form-section">
                    <h3>Información de Dirección</h3>
                    <div className="form-group">
                      <label htmlFor="address.street">Dirección</label>
                      <input
                        type="text"
                        id="address.street"
                        name="address.street"
                        value={profileData.address.street}
                        onChange={handleInputChange}
                        placeholder="Calle 123 #45-67"
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="address.city">Ciudad</label>
                        <input
                          type="text"
                          id="address.city"
                          name="address.city"
                          value={profileData.address.city}
                          onChange={handleInputChange}
                          placeholder="Bogotá"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="address.state">Departamento</label>
                        <input
                          type="text"
                          id="address.state"
                          name="address.state"
                          value={profileData.address.state}
                          onChange={handleInputChange}
                          placeholder="Cundinamarca"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="address.zipCode">Código Postal</label>
                        <input
                          type="text"
                          id="address.zipCode"
                          name="address.zipCode"
                          value={profileData.address.zipCode}
                          onChange={handleInputChange}
                          placeholder="110111"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="address.country">País</label>
                        <input
                          type="text"
                          id="address.country"
                          name="address.country"
                          value={profileData.address.country}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="save-btn" disabled={isSaving}>
                    {isSaving ? 'Guardando...' : 'Guardar Dirección'}
                  </button>
                </form>
              )}

              {/* Tab de Preferencias */}
              {activeTab === 'preferences' && (
                <form onSubmit={handleSaveProfile}>
                  <div className="form-section">
                    <h3>Tipos de Mascotas</h3>
                    <div className="pet-types-grid">
                      {petTypeOptions.map(option => (
                        <label key={option.value} className="pet-type-option">
                          <input
                            type="checkbox"
                            checked={profileData.preferences.petTypes.includes(option.value)}
                            onChange={() => handlePetTypeChange(option.value)}
                          />
                          <span className="checkmark"></span>
                          {option.label}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-section">
                    <h3>Notificaciones</h3>
                    <label className="notification-option">
                      <input
                        type="checkbox"
                        name="preferences.notifications.email"
                        checked={profileData.preferences.notifications.email}
                        onChange={handleInputChange}
                      />
                      <span className="checkmark"></span>
                      Recibir notificaciones por email
                    </label>

                    <label className="notification-option">
                      <input
                        type="checkbox"
                        name="preferences.notifications.sms"
                        checked={profileData.preferences.notifications.sms}
                        onChange={handleInputChange}
                      />
                      <span className="checkmark"></span>
                      Recibir notificaciones por SMS
                    </label>

                    <label className="notification-option">
                      <input
                        type="checkbox"
                        name="preferences.notifications.promotions"
                        checked={profileData.preferences.notifications.promotions}
                        onChange={handleInputChange}
                      />
                      <span className="checkmark"></span>
                      Recibir ofertas y promociones
                    </label>
                  </div>

                  <button type="submit" className="save-btn" disabled={isSaving}>
                    {isSaving ? 'Guardando...' : 'Guardar Preferencias'}
                  </button>
                </form>
              )}

              {/* Tab de Cambiar Contraseña */}
              {activeTab === 'password' && (
                <form onSubmit={handleChangePassword}>
                  <div className="form-section">
                    <h3>Cambiar Contraseña</h3>
                    <div className="form-group">
                      <label htmlFor="currentPassword">Contraseña Actual *</label>
                      <input
                        type="password"
                        id="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData(prev => ({
                          ...prev,
                          currentPassword: e.target.value
                        }))}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="newPassword">Nueva Contraseña *</label>
                      <input
                        type="password"
                        id="newPassword"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData(prev => ({
                          ...prev,
                          newPassword: e.target.value
                        }))}
                        required
                        minLength={6}
                      />
                      <small>Mínimo 6 caracteres</small>
                    </div>

                    <div className="form-group">
                      <label htmlFor="confirmPassword">Confirmar Nueva Contraseña *</label>
                      <input
                        type="password"
                        id="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData(prev => ({
                          ...prev,
                          confirmPassword: e.target.value
                        }))}
                        required
                        minLength={6}
                      />
                    </div>
                  </div>

                  <button type="submit" className="save-btn" disabled={isSaving}>
                    {isSaving ? 'Cambiando...' : 'Cambiar Contraseña'}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
