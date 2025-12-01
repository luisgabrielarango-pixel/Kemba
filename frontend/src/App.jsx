import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './components/Login';
import Register from './components/Register';
import './App.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleShowLogin = () => {
    setShowLogin(true);
    setShowRegister(false);
  };

  const handleShowRegister = () => {
    setShowRegister(true);
    setShowLogin(false);
  };

  const handleCloseModals = () => {
    setShowLogin(false);
    setShowRegister(false);
  };

  return (
    <div className="App">
      <Header onLoginClick={handleShowLogin} onRegisterClick={handleShowRegister} />
      
      <main className="main-content">
        <Home />
      </main>

      {/* Modales */}
      {showLogin && (
        <Login 
          onClose={handleCloseModals}
          onSwitchToRegister={handleShowRegister}
        />
      )}

      {showRegister && (
        <Register 
          onClose={handleCloseModals}
          onSwitchToLogin={handleShowLogin}
        />
      )}
    </div>
  );
}

export default App;
