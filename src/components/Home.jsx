import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import PromoBanner from './PromoBanner';
import CategoriesSection from './CategoriesSection';
import FiltersBar from './FiltersBar';
import ProductsGrid from './ProductsGrid';
import './Home.css';

const Home = () => {
  const { state, actions } = useApp();

  useEffect(() => {
    // Cargar productos iniciales
    actions.loadProducts();
  }, []);

  return (
    <div className="home">
      <PromoBanner />
      <CategoriesSection />
      
      {/* Sección de productos destacados */}
      {state.featuredProducts.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <h2>Productos Destacados</h2>
            <ProductsGrid 
              products={state.featuredProducts} 
              title="Productos Destacados"
            />
          </div>
        </section>
      )}
      
      {/* Sección de ofertas */}
      {state.dealsProducts.length > 0 && (
        <section className="deals-section">
          <div className="container">
            <h2>Ofertas Especiales</h2>
            <ProductsGrid 
              products={state.dealsProducts} 
              title="Ofertas del Día"
              showDiscount={true}
            />
          </div>
        </section>
      )}
      
      {/* Barra de filtros */}
      <FiltersBar />
      
      {/* Sección de todos los productos */}
      <section className="all-products-section">
        <div className="container">
          <h2>Todos los Productos</h2>
          <ProductsGrid 
            products={state.products} 
            loading={state.productsLoading}
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
