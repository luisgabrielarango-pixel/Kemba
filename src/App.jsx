import React from 'react';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './components/Toast';
import Header from './components/Header';
import Home from './components/Home';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <div className="App">
          <Header />
          <main>
            <Home />
          </main>
          <Footer />
        </div>
      </AppProvider>
    </ToastProvider>
  );
}

export default App
