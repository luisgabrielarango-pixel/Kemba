import React from 'react';
import './CategoriesSection.css';

const CategoriesSection = () => {
  const categories = [
    {
      id: 1,
      name: "Alimento",
      icon: "🍖",
      image: "/images/category-alimento.jpg",
      color: "#f4a261",
      description: "Nutrición premium"
    },
    {
      id: 2,
      name: "Juguetes", 
      icon: "🎾",
      image: "/images/category-juguetes.jpg",
      color: "#e76f51",
      description: "Diversión garantizada"
    },
    {
      id: 3,
      name: "Farmapet",
      icon: "💊", 
      image: "/images/category-farmapet.jpg",
      color: "#2d5a4a",
      description: "Salud y bienestar"
    },
    {
      id: 4,
      name: "Accesorios",
      icon: "🎒",
      image: "/images/category-accesorios.jpg", 
      color: "#4a7c59",
      description: "Comodidad y estilo"
    },
    {
      id: 5,
      name: "Cuidado e Higiene",
      icon: "🛁",
      image: "/images/category-cuidado.jpg",
      color: "#f4a261", 
      description: "Limpieza perfecta"
    },
    {
      id: 6,
      name: "Snacks",
      icon: "🦴",
      image: "/images/category-snacks.jpg",
      color: "#e76f51",
      description: "Premios deliciosos"
    },
    {
      id: 7,
      name: "Marcas Exclusivas", 
      icon: "⭐",
      image: "/images/category-exclusivas.jpg",
      color: "#2d5a4a",
      description: "Solo en Kemba"
    },
    {
      id: 8,
      name: "imPETibles",
      icon: "💎",
      image: "/images/category-impetibles.jpg", 
      color: "#4a7c59",
      description: "Lujo para mascotas"
    }
  ];

  return (
    <section className="categories-section">
      <div className="categories-container">
        <div className="section-header">
          <h2>Categorías</h2>
          <button className="nav-arrow left-arrow">❮</button>
          <button className="nav-arrow right-arrow">❯</button>
        </div>
        
        <div className="categories-grid">
          {categories.map(category => (
            <div 
              key={category.id} 
              className="category-card"
              style={{ '--category-color': category.color }}
            >
              <div className="category-icon-wrapper">
                <span className="category-icon">{category.icon}</span>
              </div>
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">{category.description}</p>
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
