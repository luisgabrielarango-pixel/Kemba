import React, { createContext, useContext, useReducer, useEffect } from 'react';
import apiService from '../services/api';

// Estado inicial
const initialState = {
  // Productos
  products: [],
  featuredProducts: [],
  dealsProducts: [],
  currentProduct: null,
  productsLoading: false,
  
  // Categorías y marcas
  categories: [],
  brands: [],
  
  // Filtros
  filters: {
    category: '',
    animal: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    search: '',
    sortBy: '',
    page: 1,
    limit: 12,
  },
  
  // UI
  searchSuggestions: [],
  
  // Carrito
  cart: [],
  cartOpen: false,
  
  // Usuario
  user: null,
  isAuthenticated: false,
  
  // Errores
  error: null,
};

// Tipos de acciones
const ActionTypes = {
  // Productos
  SET_PRODUCTS: 'SET_PRODUCTS',
  SET_FEATURED_PRODUCTS: 'SET_FEATURED_PRODUCTS',
  SET_DEALS_PRODUCTS: 'SET_DEALS_PRODUCTS',
  SET_CURRENT_PRODUCT: 'SET_CURRENT_PRODUCT',
  SET_PRODUCTS_LOADING: 'SET_PRODUCTS_LOADING',
  
  // Categorías y marcas
  SET_CATEGORIES: 'SET_CATEGORIES',
  SET_BRANDS: 'SET_BRANDS',
  
  // Filtros
  UPDATE_FILTERS: 'UPDATE_FILTERS',
  RESET_FILTERS: 'RESET_FILTERS',
  
  // Búsqueda
  SET_SEARCH_SUGGESTIONS: 'SET_SEARCH_SUGGESTIONS',
  
  // Carrito
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_CART_QUANTITY: 'UPDATE_CART_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  TOGGLE_CART: 'TOGGLE_CART',
  
  // Usuario
  SET_USER: 'SET_USER',
  LOGOUT: 'LOGOUT',
  
  // Errores
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_PRODUCTS:
      return { ...state, products: action.payload, productsLoading: false };
    
    case ActionTypes.SET_FEATURED_PRODUCTS:
      return { ...state, featuredProducts: action.payload };
    
    case ActionTypes.SET_DEALS_PRODUCTS:
      return { ...state, dealsProducts: action.payload };
    
    case ActionTypes.SET_CURRENT_PRODUCT:
      return { ...state, currentProduct: action.payload };
    
    case ActionTypes.SET_PRODUCTS_LOADING:
      return { ...state, productsLoading: action.payload };
    
    case ActionTypes.SET_CATEGORIES:
      return { ...state, categories: action.payload };
    
    case ActionTypes.SET_BRANDS:
      return { ...state, brands: action.payload };
    
    case ActionTypes.UPDATE_FILTERS:
      return { 
        ...state, 
        filters: { ...state.filters, ...action.payload }
      };
    
    case ActionTypes.RESET_FILTERS:
      return { 
        ...state, 
        filters: { ...initialState.filters }
      };
    
    case ActionTypes.SET_SEARCH_SUGGESTIONS:
      return { ...state, searchSuggestions: action.payload };
    
    case ActionTypes.ADD_TO_CART:
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };
    
    case ActionTypes.REMOVE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };
    
    case ActionTypes.UPDATE_CART_QUANTITY:
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    
    case ActionTypes.CLEAR_CART:
      return { ...state, cart: [] };
    
    case ActionTypes.TOGGLE_CART:
      return { ...state, cartOpen: !state.cartOpen };
    
    case ActionTypes.SET_USER:
      return { 
        ...state, 
        user: action.payload, 
        isAuthenticated: !!action.payload 
      };
    
    case ActionTypes.LOGOUT:
      return { 
        ...state, 
        user: null, 
        isAuthenticated: false,
        cart: []
      };
    
    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload };
    
    case ActionTypes.CLEAR_ERROR:
      return { ...state, error: null };
    
    default:
      return state;
  }
}

// Context
const AppContext = createContext();

// Provider
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Verificar autenticación al cargar
  useEffect(() => {
    const token = localStorage.getItem('kemba_token');
    if (token) {
      // Verificar si el token es válido
      fetch('http://localhost:5000/api/auth/verify', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      .then(response => response.json())
      .then(data => {
        if (data.valid) {
          dispatch({ type: ActionTypes.SET_USER, payload: data.user });
        } else {
          localStorage.removeItem('kemba_token');
        }
      })
      .catch(error => {
        console.error('Error verifying token:', error);
        localStorage.removeItem('kemba_token');
      });
    }
  }, []);

  // Cargar datos iniciales
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        // Cargar categorías
        const categoriesResponse = await apiService.getCategories();
        dispatch({ type: ActionTypes.SET_CATEGORIES, payload: categoriesResponse.data });

        // Cargar marcas
        const brandsResponse = await apiService.getBrands();
        dispatch({ type: ActionTypes.SET_BRANDS, payload: brandsResponse.data });

        // Cargar productos destacados
        const featuredResponse = await apiService.getFeaturedProducts();
        dispatch({ type: ActionTypes.SET_FEATURED_PRODUCTS, payload: featuredResponse.data });

        // Cargar ofertas
        const dealsResponse = await apiService.getDealsProducts();
        dispatch({ type: ActionTypes.SET_DEALS_PRODUCTS, payload: dealsResponse.data });

      } catch (error) {
        console.error('Error loading initial data:', error);
        dispatch({ type: ActionTypes.SET_ERROR, payload: 'Error cargando datos iniciales' });
      }
    };

    loadInitialData();
  }, []);

  // Acciones
  const actions = {
    // Productos
    async loadProducts(filters = {}) {
      dispatch({ type: ActionTypes.SET_PRODUCTS_LOADING, payload: true });
      try {
        const response = await apiService.getProducts(filters);
        dispatch({ type: ActionTypes.SET_PRODUCTS, payload: response.data });
        return response;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: 'Error cargando productos' });
        dispatch({ type: ActionTypes.SET_PRODUCTS_LOADING, payload: false });
        throw error;
      }
    },

    async loadProduct(id) {
      try {
        const response = await apiService.getProduct(id);
        dispatch({ type: ActionTypes.SET_CURRENT_PRODUCT, payload: response.data });
        return response.data;
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: 'Error cargando producto' });
        throw error;
      }
    },

    // Filtros
    updateFilters(newFilters) {
      dispatch({ type: ActionTypes.UPDATE_FILTERS, payload: newFilters });
    },

    resetFilters() {
      dispatch({ type: ActionTypes.RESET_FILTERS });
    },

    // Búsqueda
    async searchSuggestions(query) {
      if (query.length < 2) {
        dispatch({ type: ActionTypes.SET_SEARCH_SUGGESTIONS, payload: [] });
        return;
      }
      
      try {
        const response = await apiService.getSearchSuggestions(query);
        dispatch({ type: ActionTypes.SET_SEARCH_SUGGESTIONS, payload: response.data });
      } catch (error) {
        console.error('Error getting search suggestions:', error);
      }
    },

    // Carrito
    addToCart(product) {
      try {
        dispatch({ type: ActionTypes.ADD_TO_CART, payload: product });
      } catch (error) {
        console.error('Error in addToCart:', error);
      }
    },

    removeFromCart(productId) {
      dispatch({ type: ActionTypes.REMOVE_FROM_CART, payload: productId });
    },

    updateCartQuantity(productId, quantity) {
      if (quantity <= 0) {
        dispatch({ type: ActionTypes.REMOVE_FROM_CART, payload: productId });
      } else {
        dispatch({ type: ActionTypes.UPDATE_CART_QUANTITY, payload: { id: productId, quantity } });
      }
    },

    clearCart() {
      dispatch({ type: ActionTypes.CLEAR_CART });
    },

    toggleCart() {
      dispatch({ type: ActionTypes.TOGGLE_CART });
    },

    // Autenticación
    setUser(user) {
      dispatch({ type: ActionTypes.SET_USER, payload: user });
    },

    logout() {
      // Remover token del localStorage
      localStorage.removeItem('kemba_token');
      dispatch({ type: ActionTypes.LOGOUT });
    },

    // Errores
    setError(error) {
      dispatch({ type: ActionTypes.SET_ERROR, payload: error });
    },

    clearError() {
      dispatch({ type: ActionTypes.CLEAR_ERROR });
    }
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook personalizado
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export { ActionTypes };
