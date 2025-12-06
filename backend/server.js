const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
require('dotenv').config();
const connectDB = require('./config/database');

// Importar modelos
const Product = require('./models/Product');
const Category = require('./models/Category');
const Brand = require('./models/Brand');
const User = require('./models/User');

// Importar rutas
const authRoutes = require('./routes/auth');
const reviewRoutes = require('./routes/reviews');

// Importar datos para seeding (temporal)
const products = require('./data/products');
const categories = require('./data/categories');
const brands = require('./data/brands');

const app = express();
const PORT = process.env.PORT || 5000;

// Conectar a la base de datos
connectDB();

// Middlewares de seguridad y optimización
app.use(helmet());
app.use(compression());
app.use(morgan('combined'));
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Middleware para logs
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Usar rutas de autenticación
app.use('/api/auth', authRoutes);

// Usar rutas de reseñas
app.use('/api', reviewRoutes);

// Rutas de productos
app.get('/api/products', async (req, res) => {
  try {
    const { 
      category, 
      animal, 
      brand, 
      minPrice, 
      maxPrice, 
      search, 
      sortBy, 
      page = 1, 
      limit = 12,
      featured,
      onSale,
      inStock
    } = req.query;

    // Construir filtros para MongoDB
    const filters = { isActive: true };

    if (category) {
      filters.category = new RegExp(category, 'i');
    }

    if (animal) {
      filters.animal = animal;
    }

    if (brand) {
      filters.brand = new RegExp(brand, 'i');
    }

    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = parseFloat(minPrice);
      if (maxPrice) filters.price.$lte = parseFloat(maxPrice);
    }

    if (featured === 'true') {
      filters.isFeatured = true;
    }

    if (onSale === 'true') {
      filters.discount = { $gt: 0 };
    }

    if (inStock === 'true') {
      filters.stock = { $gt: 0 };
    }

    // Construir query
    let query = Product.find(filters);

    // Búsqueda por texto
    if (search) {
      query = Product.find({
        ...filters,
        $text: { $search: search }
      });
    }

    // Ordenamiento
    let sortOptions = {};
    if (sortBy) {
      switch (sortBy) {
        case 'price-low':
          sortOptions.price = 1;
          break;
        case 'price-high':
          sortOptions.price = -1;
          break;
        case 'rating':
          sortOptions['rating.average'] = -1;
          break;
        case 'newest':
          sortOptions.isNewProduct = -1;
          sortOptions.createdAt = -1;
          break;
        case 'name':
          sortOptions.name = 1;
          break;
        default:
          // Por defecto: productos destacados primero, luego por rating
          sortOptions = { isFeatured: -1, 'rating.average': -1, createdAt: -1 };
      }
    } else {
      sortOptions = { isFeatured: -1, 'rating.average': -1, createdAt: -1 };
    }

    // Aplicar ordenamiento
    query = query.sort(sortOptions);

    // Contar total de documentos
    const totalItems = await Product.countDocuments(search ? 
      { ...filters, $text: { $search: search } } : 
      filters
    );

    // Paginación
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginatedProducts = await query
      .skip(skip)
      .limit(parseInt(limit))
      .select('-__v')
      .lean();

    res.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalItems / parseInt(limit)),
        totalItems,
        itemsPerPage: parseInt(limit),
        hasNextPage: (skip + parseInt(limit)) < totalItems,
        hasPreviousPage: skip > 0
      }
    });
  } catch (error) {
    console.error('Error en /api/products:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor',
      error: error.message 
    });
  }
});

// Obtener producto por ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const productId = req.params.id;
    
    // Buscar por ObjectId o slug
    let product;
    if (productId.match(/^[0-9a-fA-F]{24}$/)) {
      // Es un ObjectId válido
      product = await Product.findById(productId).select('-__v');
    } else {
      // Buscar por slug
      product = await Product.findOne({ slug: productId }).select('-__v');
    }
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Producto no encontrado' 
      });
    }

    // Productos relacionados (misma categoría)
    const relatedProducts = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
      isActive: true
    })
    .select('name price images rating discount isFeatured')
    .limit(4)
    .lean();

    // Incrementar contador de vistas
    await Product.findByIdAndUpdate(product._id, {
      $inc: { 'salesStats.viewCount': 1 }
    });

    res.json({
      success: true,
      data: product,
      relatedProducts
    });
  } catch (error) {
    console.error('Error en /api/products/:id:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor',
      error: error.message 
    });
  }
});

// Rutas de categorías
app.get('/api/categories', async (req, res) => {
  try {
    const { tree = false } = req.query;
    
    let categories;
    if (tree === 'true') {
      // Obtener árbol de categorías
      categories = await Category.getCategoryTree();
    } else {
      // Obtener todas las categorías activas
      categories = await Category.find({ isActive: true })
        .sort({ sortOrder: 1, name: 1 })
        .select('-__v')
        .lean();
    }

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Error en /api/categories:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor',
      error: error.message 
    });
  }
});

// Obtener categoría por ID o slug
app.get('/api/categories/:id', async (req, res) => {
  try {
    const categoryId = req.params.id;
    
    let category;
    if (categoryId.match(/^[0-9a-fA-F]{24}$/)) {
      // Es un ObjectId válido
      category = await Category.findById(categoryId)
        .populate('subcategories')
        .select('-__v');
    } else {
      // Buscar por slug
      category = await Category.findOne({ slug: categoryId })
        .populate('subcategories')
        .select('-__v');
    }
    
    if (!category) {
      return res.status(404).json({ 
        success: false, 
        message: 'Categoría no encontrada' 
      });
    }

    // Actualizar conteo de productos
    await category.updateProductCount();

    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    console.error('Error en /api/categories/:id:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor',
      error: error.message 
    });
  }
});

// Rutas de marcas
app.get('/api/brands', async (req, res) => {
  try {
    const { category, featured = false, exclusive = false } = req.query;

    let brands;
    if (category) {
      brands = await Brand.getByCategory(category);
    } else if (featured === 'true') {
      brands = await Brand.getFeatured();
    } else if (exclusive === 'true') {
      brands = await Brand.getExclusive();
    } else {
      brands = await Brand.find({ isActive: true })
        .sort({ sortOrder: 1, name: 1 })
        .select('-__v')
        .lean();
    }

    res.json({
      success: true,
      data: brands
    });
  } catch (error) {
    console.error('Error en /api/brands:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor',
      error: error.message 
    });
  }
});

// Productos destacados
app.get('/api/products/featured', async (req, res) => {
  try {
    const { limit = 8 } = req.query;
    
    const featuredProducts = await Product.find({ 
      isFeatured: true, 
      isActive: true 
    })
    .select('name price images rating discount brand category')
    .sort({ 'rating.average': -1, createdAt: -1 })
    .limit(parseInt(limit))
    .lean();
    
    res.json({
      success: true,
      data: featuredProducts
    });
  } catch (error) {
    console.error('Error en /api/products/featured:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor',
      error: error.message 
    });
  }
});

// Ofertas especiales
app.get('/api/products/deals', async (req, res) => {
  try {
    const { limit = 8 } = req.query;
    
    const dealsProducts = await Product.find({ 
      discount: { $gt: 0 }, 
      isActive: true 
    })
    .select('name price originalPrice images rating discount brand category')
    .sort({ discount: -1, 'rating.average': -1 })
    .limit(parseInt(limit))
    .lean();
    
    res.json({
      success: true,
      data: dealsProducts
    });
  } catch (error) {
    console.error('Error en /api/products/deals:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor',
      error: error.message 
    });
  }
});

// Búsqueda con autocompletado
app.get('/api/search/suggestions', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.length < 2) {
      return res.json({ success: true, data: [] });
    }

    const searchRegex = new RegExp(q, 'i');
    const suggestions = new Set();

    // Buscar productos por nombre
    const productNames = await Product.find({ 
      name: searchRegex, 
      isActive: true 
    })
    .select('name')
    .limit(5)
    .lean();
    
    productNames.forEach(p => suggestions.add(p.name));

    // Buscar marcas
    const brands = await Brand.find({ 
      name: searchRegex, 
      isActive: true 
    })
    .select('name')
    .limit(3)
    .lean();
    
    brands.forEach(b => suggestions.add(b.name));

    // Buscar categorías
    const categories = await Category.find({ 
      name: searchRegex, 
      isActive: true 
    })
    .select('name')
    .limit(3)
    .lean();
    
    categories.forEach(c => suggestions.add(c.name));

    const suggestionArray = Array.from(suggestions).slice(0, 8);

    res.json({
      success: true,
      data: suggestionArray
    });
  } catch (error) {
    console.error('Error en /api/search/suggestions:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor',
      error: error.message 
    });
  }
});

// Ruta de salud del API
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Kemba API funcionando correctamente',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Ruta no encontrada' 
  });
});

// Manejo global de errores
app.use((error, req, res, next) => {
  console.error('Error global:', error);
  res.status(500).json({ 
    success: false, 
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Kemba Backend funcionando en puerto ${PORT}`);
  console.log(`📊 API URL: http://localhost:${PORT}/api`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
});
