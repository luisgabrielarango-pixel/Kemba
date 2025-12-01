import React from 'react';
import { useApp } from '../context/AppContext';
import './CategoriesSection.css';

const CategoriesSection = () => {
  const { state, actions } = useApp();

  const handleCategoryClick = (categoryName) => {
    actions.updateFilters({ category: categoryName, page: 1 });
    actions.loadProducts({ ...state.filters, category: categoryName, page: 1 });
  };

  // Íconos para las categorías
  const categoryIcons = {
    'Alimento': '🥘',
    'Juguetes': '🎾',
    'Farmapet': '💊',
    'Accesorios': '🎀',
    'Cuidado e Higiene': '🛁',
    'Snacks': '🦴',
    'Marcas Exclusivas': '⭐',
    'imPETibles': '💎'
  };

  return (
    <section className="categories-section">
      <div className="container">
        <h2 className="section-title">Explora Nuestras Categorías</h2>
        <p className="section-subtitle">
          Encuentra exactamente lo que necesita tu mascota
        </p>
        
        <div className="categories-grid">
          {state.categories.map((category) => (
            <div
              key={category._id}
              className="category-card"
              onClick={() => handleCategoryClick(category.name)}
            >
              <div className="category-icon">
                {categoryIcons[category.name] || '🐾'}
              </div>
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">
                {category.description || `Productos de ${category.name.toLowerCase()}`}
              </p>
              <div className="category-count">
                {category.productCount || 0} productos
              </div>
              <div className="category-overlay">
                <button className="category-btn">Ver Productos</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
