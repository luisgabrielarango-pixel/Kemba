const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre de la categoría es requerido'],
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
    maxlength: [500, 'La descripción no puede tener más de 500 caracteres']
  },
  
  // Jerarquía de categorías
  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null
  },
  level: {
    type: Number,
    default: 0,
    min: [0, 'El nivel no puede ser negativo']
  },
  
  // Imagen de la categoría
  image: {
    url: {
      type: String,
      default: ''
    },
    alt: {
      type: String,
      default: ''
    }
  },
  
  // Icono para la categoría
  icon: {
    type: String,
    default: ''
  },
  
  // Animales aplicables
  animals: [{
    type: String,
    enum: ['Perro', 'Gato', 'Ave', 'Pez', 'Reptil', 'Roedor', 'Universal']
  }],
  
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
  
  // Estado y configuración
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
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
  
  // Configuración de filtros para esta categoría
  availableFilters: [{
    name: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['select', 'multiselect', 'range', 'checkbox'],
      required: true
    },
    options: [String]
  }],
  
  // Promociones y descuentos específicos de categoría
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
    }
  }],
  
  // Usuario que creó/editó la categoría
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
categorySchema.index({ name: 'text', description: 'text' });
categorySchema.index({ parent: 1 });
categorySchema.index({ level: 1 });
categorySchema.index({ isActive: 1, sortOrder: 1 });
categorySchema.index({ slug: 1 });

// Virtual para obtener subcategorías
categorySchema.virtual('subcategories', {
  ref: 'Category',
  localField: '_id',
  foreignField: 'parent'
});

// Virtual para obtener productos de la categoría
categorySchema.virtual('products', {
  ref: 'Product',
  localField: 'name',
  foreignField: 'category'
});

// Middleware pre-save
categorySchema.pre('save', async function() {
  // Generar slug
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  
  // Actualizar el nivel basado en el parent
  if (this.isModified('parent')) {
    if (this.parent) {
      try {
        const parentCategory = await this.constructor.findById(this.parent);
        if (parentCategory) {
          this.level = parentCategory.level + 1;
        }
      } catch (error) {
        throw error;
      }
    } else {
      this.level = 0;
    }
  }
});

// Método estático para obtener árbol de categorías
categorySchema.statics.getCategoryTree = async function() {
  const categories = await this.find({ isActive: true })
    .sort({ level: 1, sortOrder: 1, name: 1 })
    .populate('subcategories');
  
  const buildTree = (parentId = null) => {
    return categories
      .filter(cat => 
        parentId === null ? 
        (cat.parent === null || cat.parent === undefined) : 
        cat.parent && cat.parent.toString() === parentId.toString()
      )
      .map(cat => ({
        ...cat.toObject(),
        children: buildTree(cat._id)
      }));
  };
  
  return buildTree();
};

// Método estático para obtener categorías principales
categorySchema.statics.getMainCategories = function() {
  return this.find({ 
    parent: null, 
    isActive: true 
  }).sort({ sortOrder: 1, name: 1 });
};

// Método para obtener la ruta completa de la categoría
categorySchema.methods.getFullPath = async function() {
  const path = [this.name];
  let current = this;
  
  while (current.parent) {
    current = await this.constructor.findById(current.parent);
    if (current) {
      path.unshift(current.name);
    } else {
      break;
    }
  }
  
  return path.join(' > ');
};

// Método para actualizar el conteo de productos
categorySchema.methods.updateProductCount = async function() {
  const Product = mongoose.model('Product');
  const count = await Product.countDocuments({ 
    category: this.name,
    isActive: true 
  });
  
  this.productCount = count;
  return this.save();
};

module.exports = mongoose.model('Category', categorySchema);
