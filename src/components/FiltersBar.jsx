import React from 'react';
import { useApp } from '../context/AppContext';
import './FiltersBar.css';

const FiltersBar = () => {
  const { state, actions } = useApp();

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...state.filters, [filterType]: value, page: 1 };
    actions.updateFilters(newFilters);
    actions.loadProducts(newFilters);
  };

  const clearFilters = () => {
    actions.resetFilters();
    actions.loadProducts();
  };

  const hasActiveFilters = state.filters.category || state.filters.animal || state.filters.brand || state.filters.search;

  return (
    <div className="filters-bar">
      <div className="container">
        <div className="filters-content">
          {/* Filtro por categoría */}
          <div className="filter-group">
            <label>Categoría:</label>
            <select 
              value={state.filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="filter-select"
            >
              <option value="">Todas las categorías</option>
              {state.categories.map(category => (
                <option key={category._id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro por animal */}
          <div className="filter-group">
            <label>Mascota:</label>
            <select 
              value={state.filters.animal}
              onChange={(e) => handleFilterChange('animal', e.target.value)}
              className="filter-select"
            >
              <option value="">Todas las mascotas</option>
              <option value="Perro">🐕 Perros</option>
              <option value="Gato">🐱 Gatos</option>
              <option value="Ave">🐦 Aves</option>
              <option value="Pez">🐠 Peces</option>
              <option value="Reptil">🦎 Reptiles</option>
              <option value="Roedor">🐹 Roedores</option>
            </select>
          </div>

          {/* Filtro por marca */}
          <div className="filter-group">
            <label>Marca:</label>
            <select 
              value={state.filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
              className="filter-select"
            >
              <option value="">Todas las marcas</option>
              {state.brands.map(brand => (
                <option key={brand._id} value={brand.name}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro por precio */}
          <div className="filter-group price-group">
            <label>Precio:</label>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min"
                value={state.filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                className="price-input"
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={state.filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                className="price-input"
              />
            </div>
          </div>

          {/* Ordenamiento */}
          <div className="filter-group">
            <label>Ordenar por:</label>
            <select 
              value={state.filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="filter-select"
            >
              <option value="">Relevancia</option>
              <option value="price-low">Precio: Menor a Mayor</option>
              <option value="price-high">Precio: Mayor a Menor</option>
              <option value="rating">Mejor Calificados</option>
              <option value="newest">Más Nuevos</option>
              <option value="name">Nombre A-Z</option>
            </select>
          </div>

          {/* Botón limpiar filtros */}
          {hasActiveFilters && (
            <button 
              onClick={clearFilters}
              className="clear-filters-btn"
            >
              Limpiar Filtros
            </button>
          )}
        </div>

        {/* Resultados encontrados */}
        <div className="results-info">
          <span className="results-text">
            {state.products.length > 0 
              ? `${state.products.length} productos encontrados`
              : 'No se encontraron productos'
            }
          </span>
        </div>
      </div>
    </div>
  );
};

export default FiltersBar;
