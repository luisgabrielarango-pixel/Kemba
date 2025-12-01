const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre de la marca es requerido'],
    unique: true,
    trim: true,
    maxlength: [100, 'El nombre no puede tener más de 100 caracteres']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    maxlength: [1000, 'La descripción no puede tener más de 1000 caracteres']
  },
  
  // Logo e imágenes de la marca
  logo: {
    url: {
      type: String,
      default: ''
    },
    alt: {
      type: String,
      default: ''
    }
  },
  banner: {
    url: {
      type: String,
      default: ''
    },
    alt: {
      type: String,
      default: ''
    }
  },
  
  // Información de contacto
  contact: {
    website: {
      type: String,
      validate: {
        validator: function(v) {
          return !v || /^https?:\/\/.+/.test(v);
        },
        message: 'La URL del sitio web debe ser válida'
      }
    },
    email: {
      type: String,
      validate: {
        validator: function(v) {
          return !v || /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(v);
        },
        message: 'El email debe ser válido'
      }
    },
    phone: String,
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      zipCode: String
    }
  },
  
  // Categorías donde opera la marca
  categories: [{
    type: String,
    enum: ['Alimento', 'Juguetes', 'Farmapet', 'Accesorios', 'Cuidado e Higiene', 'Snacks', 'Marcas Exclusivas', 'imPETibles']
  }],
  
  // Animales para los que fabrica productos
  animals: [{
    type: String,
    enum: ['Perro', 'Gato', 'Ave', 'Pez', 'Reptil', 'Roedor', 'Universal']
  }],
  
  // Información comercial
  manufacturer: {
    type: String,
    trim: true
  },
  country: {
    type: String,
    trim: true
  },
  establishedYear: {
    type: Number,
    min: [1800, 'El año de fundación no puede ser anterior a 1800'],
    max: [new Date().getFullYear(), 'El año no puede ser futuro']
  },
  
  // Estado y configuración
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isExclusive: {
    type: Boolean,
    default: false
  },
  sortOrder: {
    type: Number,
    default: 0
  },
  
  // Estadísticas
  productCount: {
    type: Number,
    default: 0
  },
  averageRating: {
    type: Number,
    default: 0,
    min: [0, 'La calificación no puede ser negativa'],
    max: [5, 'La calificación no puede ser mayor a 5']
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  
  // SEO
  metaTitle: {
    type: String,
    maxlength: [60, 'El meta título no puede tener más de 60 caracteres']
  },
  metaDescription: {
    type: String,
    maxlength: [160, 'La meta descripción no puede tener más de 160 caracteres']
  },
  keywords: [String],
  
  // Certificaciones y premios
  certifications: [{
    name: {
      type: String,
      required: true
    },
    issuedBy: String,
    issueDate: Date,
    expiryDate: Date,
    certificateUrl: String
  }],
  
  awards: [{
    name: {
      type: String,
      required: true
    },
    year: Number,
    organization: String,
    description: String
  }],
  
  // Políticas de la marca
  policies: {
    returnPolicy: String,
    warrantyPeriod: {
      value: Number,
      unit: {
        type: String,
        enum: ['days', 'months', 'years']
      }
    },
    shippingInfo: String
  },
  
  // Redes sociales
  socialMedia: {
    facebook: String,
    instagram: String,
    twitter: String,
    youtube: String,
    tiktok: String
  },
  
  // Promociones específicas de marca
  promotions: [{
    name: String,
    description: String,
    discountPercentage: {
      type: Number,
      min: 0,
      max: 100
    },
    startDate: Date,
    endDate: Date,
    isActive: {
      type: Boolean,
      default: false
    },
    minPurchase: {
      type: Number,
      default: 0
    }
  }],
  
  // Usuario que creó/editó la marca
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

// Índices
brandSchema.index({ name: 'text', description: 'text' });
brandSchema.index({ isActive: 1, sortOrder: 1 });
brandSchema.index({ isFeatured: -1, name: 1 });
brandSchema.index({ slug: 1 });
brandSchema.index({ categories: 1 });
brandSchema.index({ animals: 1 });

// Virtual para obtener productos de la marca
brandSchema.virtual('products', {
  ref: 'Product',
  localField: 'name',
  foreignField: 'brand'
});

// Middleware para generar slug
brandSchema.pre('save', function() {
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
});

// Método estático para obtener marcas por categoría
brandSchema.statics.getByCategory = function(category) {
  return this.find({ 
    categories: category,
    isActive: true 
  }).sort({ sortOrder: 1, name: 1 });
};

// Método estático para obtener marcas destacadas
brandSchema.statics.getFeatured = function() {
  return this.find({ 
    isFeatured: true,
    isActive: true 
  }).sort({ sortOrder: 1, name: 1 });
};

// Método estático para obtener marcas exclusivas
brandSchema.statics.getExclusive = function() {
  return this.find({ 
    isExclusive: true,
    isActive: true 
  }).sort({ sortOrder: 1, name: 1 });
};

// Método para actualizar estadísticas de la marca
brandSchema.methods.updateStats = async function() {
  const Product = mongoose.model('Product');
  
  // Contar productos
  const productCount = await Product.countDocuments({ 
    brand: this.name,
    isActive: true 
  });
  
  // Calcular calificación promedio
  const products = await Product.find({ 
    brand: this.name,
    isActive: true 
  }).select('rating');
  
  let totalRating = 0;
  let totalReviews = 0;
  
  products.forEach(product => {
    if (product.rating.count > 0) {
      totalRating += product.rating.average * product.rating.count;
      totalReviews += product.rating.count;
    }
  });
  
  this.productCount = productCount;
  this.totalReviews = totalReviews;
  this.averageRating = totalReviews > 0 ? totalRating / totalReviews : 0;
  
  return this.save();
};

// Método para obtener promociones activas
brandSchema.methods.getActivePromotions = function() {
  const now = new Date();
  return this.promotions.filter(promo => 
    promo.isActive && 
    (!promo.startDate || promo.startDate <= now) &&
    (!promo.endDate || promo.endDate >= now)
  );
};

module.exports = mongoose.model('Brand', brandSchema);
