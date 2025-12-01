const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre del producto es requerido'],
    trim: true,
    maxlength: [200, 'El nombre no puede tener más de 200 caracteres']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'La descripción es requerida'],
    maxlength: [2000, 'La descripción no puede tener más de 2000 caracteres']
  },
  shortDescription: {
    type: String,
    maxlength: [300, 'La descripción corta no puede tener más de 300 caracteres']
  },
  
  // Categorización
  category: {
    type: String,
    required: [true, 'La categoría es requerida'],
    enum: ['Alimento', 'Juguetes', 'Farmapet', 'Accesorios', 'Cuidado e Higiene', 'Snacks', 'Marcas Exclusivas', 'imPETibles']
  },
  subcategory: {
    type: String,
    required: [true, 'La subcategoría es requerida']
  },
  animal: {
    type: String,
    required: [true, 'El tipo de animal es requerido'],
    enum: ['Perro', 'Gato', 'Ave', 'Pez', 'Reptil', 'Roedor', 'Universal']
  },
  
  // Marca y fabricante
  brand: {
    type: String,
    required: [true, 'La marca es requerida'],
    trim: true
  },
  manufacturer: {
    type: String,
    trim: true
  },
  model: {
    type: String,
    trim: true
  },
  
  // Precios y descuentos
  price: {
    type: Number,
    required: [true, 'El precio es requerido'],
    min: [0, 'El precio no puede ser negativo']
  },
  originalPrice: {
    type: Number,
    min: [0, 'El precio original no puede ser negativo']
  },
  costPrice: {
    type: Number,
    min: [0, 'El precio de costo no puede ser negativo']
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'El descuento no puede ser negativo'],
    max: [100, 'El descuento no puede ser mayor a 100%']
  },
  
  // Inventario
  stock: {
    type: Number,
    required: [true, 'El stock es requerido'],
    min: [0, 'El stock no puede ser negativo'],
    default: 0
  },
  minStock: {
    type: Number,
    default: 5,
    min: [0, 'El stock mínimo no puede ser negativo']
  },
  maxStock: {
    type: Number,
    default: 1000
  },
  
  // Variantes (tallas, sabores, etc.)
  variants: [{
    name: {
      type: String,
      required: true
    },
    value: {
      type: String,
      required: true
    },
    priceAdjustment: {
      type: Number,
      default: 0
    },
    stock: {
      type: Number,
      default: 0
    },
    sku: {
      type: String
    }
  }],
  
  // Imágenes
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      default: ''
    },
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  
  // Especificaciones del producto
  specifications: {
    weight: {
      value: Number,
      unit: {
        type: String,
        enum: ['g', 'kg', 'lb', 'oz']
      }
    },
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
      unit: {
        type: String,
        enum: ['cm', 'm', 'in', 'ft']
      }
    },
    color: String,
    material: String,
    ageRange: {
      min: Number,
      max: Number,
      unit: {
        type: String,
        enum: ['months', 'years']
      }
    },
    suitableFor: [String] // ['small dogs', 'large cats', etc.]
  },
  
  // Características y beneficios
  features: [{
    type: String,
    trim: true
  }],
  benefits: [{
    type: String,
    trim: true
  }],
  
  // Información nutricional (para alimentos)
  nutritionalInfo: {
    protein: Number,
    fat: Number,
    fiber: Number,
    moisture: Number,
    ash: Number,
    calories: Number,
    ingredients: [String],
    allergens: [String]
  },
  
  // SEO y marketing
  metaTitle: {
    type: String,
    maxlength: [60, 'El meta título no puede tener más de 60 caracteres']
  },
  metaDescription: {
    type: String,
    maxlength: [160, 'La meta descripción no puede tener más de 160 caracteres']
  },
  keywords: [String],
  
  // Estado del producto
  isActive: {
    type: Boolean,
    default: true
  },
  isNewProduct: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isBestSeller: {
    type: Boolean,
    default: false
  },
  
  // Calificaciones y reseñas
  rating: {
    average: {
      type: Number,
      default: 0,
      min: [0, 'La calificación no puede ser negativa'],
      max: [5, 'La calificación no puede ser mayor a 5']
    },
    count: {
      type: Number,
      default: 0
    }
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      maxlength: [1000, 'El comentario no puede tener más de 1000 caracteres']
    },
    isVerifiedPurchase: {
      type: Boolean,
      default: false
    },
    helpfulVotes: {
      type: Number,
      default: 0
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Estadísticas de ventas
  salesStats: {
    totalSold: {
      type: Number,
      default: 0
    },
    totalRevenue: {
      type: Number,
      default: 0
    },
    viewCount: {
      type: Number,
      default: 0
    },
    wishlistCount: {
      type: Number,
      default: 0
    }
  },
  
  // Información de envío
  shipping: {
    weight: {
      type: Number,
      required: true,
      min: [0, 'El peso de envío no puede ser negativo']
    },
    dimensions: {
      length: Number,
      width: Number,
      height: Number
    },
    freeShipping: {
      type: Boolean,
      default: false
    },
    shippingClass: {
      type: String,
      enum: ['standard', 'heavy', 'fragile', 'refrigerated'],
      default: 'standard'
    }
  },
  
  // Productos relacionados
  relatedProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  
  // Fechas importantes
  availableFrom: {
    type: Date,
    default: Date.now
  },
  availableUntil: Date,
  
  // Usuario que creó/editó el producto
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Índices para mejorar el rendimiento
productSchema.index({ name: 'text', description: 'text', brand: 'text' });
productSchema.index({ category: 1, animal: 1 });
productSchema.index({ brand: 1 });
productSchema.index({ price: 1 });
productSchema.index({ 'rating.average': -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ isActive: 1, isNewProduct: -1, isFeatured: -1 });
productSchema.index({ slug: 1 });

// Virtual para obtener el precio con descuento
productSchema.virtual('discountedPrice').get(function() {
  if (this.discount > 0) {
    return this.price * (1 - this.discount / 100);
  }
  return this.price;
});

// Virtual para verificar si está en stock
productSchema.virtual('inStock').get(function() {
  return this.stock > 0;
});

// Virtual para verificar si el stock está bajo
productSchema.virtual('lowStock').get(function() {
  return this.stock <= this.minStock && this.stock > 0;
});

// Middleware pre-save
productSchema.pre('save', function() {
  // Generar slug antes de guardar
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  
  // Calcular el descuento automáticamente
  if (this.originalPrice && this.price && this.originalPrice > this.price) {
    this.discount = Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
});

// Método estático para buscar productos
productSchema.statics.findByFilters = function(filters) {
  let query = this.find({ isActive: true });
  
  if (filters.category) {
    query = query.where('category').equals(filters.category);
  }
  
  if (filters.animal) {
    query = query.where('animal').equals(filters.animal);
  }
  
  if (filters.brand) {
    query = query.where('brand').regex(new RegExp(filters.brand, 'i'));
  }
  
  if (filters.minPrice || filters.maxPrice) {
    const priceFilter = {};
    if (filters.minPrice) priceFilter.$gte = filters.minPrice;
    if (filters.maxPrice) priceFilter.$lte = filters.maxPrice;
    query = query.where('price').and([priceFilter]);
  }
  
  if (filters.search) {
    query = query.$text({ $search: filters.search });
  }
  
  if (filters.inStock) {
    query = query.where('stock').gt(0);
  }
  
  if (filters.featured) {
    query = query.where('isFeatured').equals(true);
  }
  
  return query;
};

// Método para actualizar estadísticas de venta
productSchema.methods.updateSalesStats = function(quantity, revenue) {
  this.salesStats.totalSold += quantity;
  this.salesStats.totalRevenue += revenue;
  return this.save();
};

module.exports = mongoose.model('Product', productSchema);
