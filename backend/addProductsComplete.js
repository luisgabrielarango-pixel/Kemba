require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Brand = require('./models/Brand');

mongoose.connect(process.env.MONGODB_URI);

async function addNewProducts() {
  try {
    console.log('🔄 Conectando a MongoDB...');
    
    // Buscar categoría de Alimento
    const alimentoCategory = await Category.findOne({ name: 'Alimento' });
    console.log('📂 Categoría encontrada:', alimentoCategory?.name);

    if (!alimentoCategory) {
      console.error('❌ No se encontró la categoría Alimento');
      return;
    }
    
    // Buscar marcas o crearlas si no existen
    const brandsData = [
      { name: 'Chunky', description: 'Alimento premium para mascotas' },
      { name: 'Nutrecan', description: 'Nutrición especializada para perros' },
      { name: 'Nutra Nuggets', description: 'Alimento balanceado para mascotas' },
      { name: 'Max', description: 'Alimento completo y balanceado' },
      { name: 'Purina', description: 'Marca líder en nutrición para mascotas' },
      { name: 'Gati', description: 'Alimento especializado para gatos' },
      { name: 'Whiskas', description: 'Nutrición completa para gatos' },
      { name: 'Monello', description: 'Alimento super premium para mascotas' }
    ];

    const brands = {};
    for (const brandData of brandsData) {
      let brand = await Brand.findOne({ name: brandData.name });
      if (!brand) {
        brand = await Brand.create({
          ...brandData,
          logo: `/images/brands/${brandData.name.toLowerCase()}-logo.png`
        });
        console.log(`✅ Marca creada: ${brand.name}`);
      }
      brands[brandData.name] = brand;
    }

    // Productos nuevos basados en las imágenes
    const newProducts = [
      {
        name: 'Chunky Adulto Pollo y Cereales',
        description: 'Alimento completo y balanceado para perros adultos, elaborado con pollo y cereales para una nutrición óptima.',
        shortDescription: 'Alimento premium para perros adultos con pollo',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Perro',
        brand: brands['Chunky'].name,
        price: 45900,
        originalPrice: 52900,
        discount: 13,
        stock: 25,
        images: [{
          url: '/images/products/chunky-adult-pollo.jpg',
          alt: 'Chunky Adulto Pollo y Cereales',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 15,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 15,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Rico en proteínas de pollo',
          'Cereales para energía',
          'Vitaminas y minerales',
          'Fortalece el sistema inmune'
        ],
        keywords: ['chunky', 'adulto', 'pollo', 'cereales', 'premium'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Chunky Adulto Carne y Cereales',
        description: 'Delicioso alimento para perros adultos con carne de res y cereales, proporcionando todos los nutrientes necesarios.',
        shortDescription: 'Alimento premium con carne para perros adultos',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Perro',
        brand: brands['Chunky'].name,
        price: 43900,
        originalPrice: 49900,
        discount: 12,
        stock: 30,
        images: [{
          url: '/images/products/chunky-adult-carne.jpg',
          alt: 'Chunky Adulto Carne y Cereales',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 15,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 15,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Proteína de carne de res',
          'Cereales nutritivos',
          'Omega 3 y 6',
          'Digestión saludable'
        ],
        keywords: ['chunky', 'adulto', 'carne', 'cereales', 'premium'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Chunky Cachorro Premium',
        description: 'Alimento especialmente formulado para cachorros en crecimiento, con todos los nutrientes esenciales para su desarrollo.',
        shortDescription: 'Alimento premium para cachorros en crecimiento',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Perro',
        brand: brands['Chunky'].name,
        price: 38900,
        originalPrice: 44900,
        discount: 13,
        stock: 20,
        images: [{
          url: '/images/products/chunky-cachorro.jpg',
          alt: 'Chunky Cachorro Premium',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 8,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 8,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Especial para cachorros',
          'DHA para desarrollo cerebral',
          'Calcio para huesos fuertes',
          'Fácil digestión'
        ],
        keywords: ['chunky', 'cachorro', 'premium', 'crecimiento', 'DHA'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Nutrecan Premium Croquetas Adultos',
        description: 'Croquetas premium para perros adultos, formuladas con ingredientes de alta calidad para una nutrición completa.',
        shortDescription: 'Croquetas premium para perros adultos',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Perro',
        brand: brands['Nutrecan'].name,
        price: 67900,
        originalPrice: 74900,
        discount: 9,
        stock: 15,
        images: [{
          url: '/images/products/nutrecan-adultos.jpg',
          alt: 'Nutrecan Premium Croquetas Adultos',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 18,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 18,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Ingredientes premium',
          'Proteína de alta calidad',
          'Antioxidantes naturales',
          'Pelaje brillante y saludable'
        ],
        keywords: ['nutrecan', 'adulto', 'premium', 'croquetas', 'antioxidantes'],
        isActive: true,
        isFeatured: false,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Nutra Nuggets Maintenance Adultos',
        description: 'Alimento de mantenimiento para perros adultos activos, con balance perfecto de proteínas y nutrientes.',
        shortDescription: 'Alimento de mantenimiento para perros activos',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Perro',
        brand: brands['Nutra Nuggets'].name,
        price: 89900,
        originalPrice: 99900,
        discount: 10,
        stock: 12,
        images: [{
          url: '/images/products/nutra-nuggets-maintenance.jpg',
          alt: 'Nutra Nuggets Maintenance Adultos',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 15,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 15,
          freeShipping: true,
          shippingClass: 'standard'
        },
        features: [
          'Para perros activos',
          'Balance nutricional perfecto',
          'Energía sostenida',
          'Digestibilidad superior'
        ],
        keywords: ['nutra nuggets', 'adulto', 'activo', 'mantenimiento', 'energía'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Max Premium Adultos',
        description: 'Nueva fórmula mejorada de Max para perros adultos, con mejor digestibilidad y sabor irresistible.',
        shortDescription: 'Nueva fórmula Max para perros adultos',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Perro',
        brand: brands['Max'].name,
        price: 54900,
        originalPrice: 62900,
        discount: 13,
        stock: 18,
        images: [{
          url: '/images/products/max-premium-adultos.jpg',
          alt: 'Max Premium Adultos',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 15,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 15,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Nueva fórmula mejorada',
          'Mejor digestibilidad',
          'Sabor irresistible',
          'Nutrición completa'
        ],
        keywords: ['max', 'adulto', 'nueva fórmula', 'premium', 'digestible'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Nutrecan Premium Adultos Morado',
        description: 'Fórmula premium de Nutrecan para perros adultos grandes, con proteínas de alta calidad y condroprotectores.',
        shortDescription: 'Premium para perros adultos grandes',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Perro',
        brand: brands['Nutrecan'].name,
        price: 78900,
        originalPrice: 87900,
        discount: 10,
        stock: 10,
        images: [{
          url: '/images/products/nutrecan-premium-morado.jpg',
          alt: 'Nutrecan Premium Adultos Morado',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 20,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 20,
          freeShipping: true,
          shippingClass: 'heavy'
        },
        features: [
          'Para razas grandes',
          'Condroprotectores',
          'Articulaciones saludables',
          'Proteína premium'
        ],
        keywords: ['nutrecan', 'adulto', 'razas grandes', 'articulaciones', 'premium'],
        isActive: true,
        isFeatured: false,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Purina Cat Chow + Felix Combo',
        description: 'Combo especial de alimentación para gatos: Cat Chow alimento seco + sobres húmedos Felix para una nutrición completa.',
        shortDescription: 'Combo Cat Chow + Felix para gatos',
        category: 'Alimento',
        subcategory: 'Combo',
        animal: 'Gato',
        brand: brands['Purina'].name,
        price: 89900,
        originalPrice: 104900,
        discount: 14,
        stock: 25,
        images: [{
          url: '/images/products/purina-cat-chow-felix.jpg',
          alt: 'Purina Cat Chow + Felix Combo',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 8,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 8.5,
          freeShipping: true,
          shippingClass: 'standard'
        },
        features: [
          'Combo completo',
          'Alimento seco + húmedo',
          'Nutrición balanceada',
          'Variedad de sabores'
        ],
        keywords: ['purina', 'gatos', 'combo', 'cat chow', 'felix'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Gati Premium Gatitos',
        description: 'Alimento especial para gatitos desde el destete hasta el año de edad, con DHA y nutrientes esenciales para su crecimiento.',
        shortDescription: 'Alimento premium para gatitos en crecimiento',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Gato',
        brand: brands['Gati'].name,
        price: 24900,
        originalPrice: 29900,
        discount: 17,
        stock: 35,
        images: [{
          url: '/images/products/gati-gatitos.jpg',
          alt: 'Gati Premium Gatitos',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 1,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 1.2,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Especial para gatitos',
          'DHA para desarrollo cerebral',
          'Fácil digestión',
          'Crecimiento saludable'
        ],
        keywords: ['gati', 'gatitos', 'crecimiento', 'DHA', 'premium'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Whiskas Adulto Carne y Pollo',
        description: 'Delicioso alimento para gatos adultos con sabores de carne y pollo, proporcionando nutrición completa y balanceada.',
        shortDescription: 'Alimento Whiskas para gatos adultos',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Gato',
        brand: brands['Whiskas'].name,
        price: 34900,
        originalPrice: 39900,
        discount: 13,
        stock: 28,
        images: [{
          url: '/images/products/whiskas-adulto-carne.jpg',
          alt: 'Whiskas Adulto Carne y Pollo',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 1.4,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 1.6,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Sabor carne y pollo',
          'Nutrición completa',
          'Para gatos adultos',
          'Vitaminas esenciales'
        ],
        keywords: ['whiskas', 'gatos', 'adulto', 'carne', 'pollo'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Monello Premium Salmón Gatos',
        description: 'Alimento super premium para gatos con salmón, rico en Omega 3, ideal para el cuidado del pelaje y la piel.',
        shortDescription: 'Super premium con salmón para gatos',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Gato',
        brand: brands['Monello'].name,
        price: 45900,
        originalPrice: 52900,
        discount: 13,
        stock: 15,
        images: [{
          url: '/images/products/monello-salmon-gatos.jpg',
          alt: 'Monello Premium Salmón Gatos',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 3,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 3.2,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Rico en salmón',
          'Omega 3 para pelaje',
          'Super premium',
          'Piel y pelaje saludables'
        ],
        keywords: ['monello', 'gatos', 'salmón', 'omega3', 'super premium'],
        isActive: true,
        isFeatured: true,
        rating: {
          average: 0,
          count: 0
        }
      },
      {
        name: 'Gatsy Adulto Completo',
        description: 'Alimento completo y balanceado para gatos adultos, con ingredientes naturales y sin colorantes artificiales.',
        shortDescription: 'Alimento completo natural para gatos',
        category: 'Alimento',
        subcategory: 'Alimento Seco',
        animal: 'Gato',
        brand: brands['Purina'].name,
        price: 28900,
        originalPrice: 33900,
        discount: 15,
        stock: 22,
        images: [{
          url: '/images/products/gatsy-adulto.jpg',
          alt: 'Gatsy Adulto Completo',
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: 7,
            unit: 'kg'
          }
        },
        shipping: {
          weight: 7.5,
          freeShipping: false,
          shippingClass: 'standard'
        },
        features: [
          'Ingredientes naturales',
          'Sin colorantes artificiales',
          'Nutrición balanceada',
          'Para gatos adultos'
        ],
        keywords: ['gatsy', 'gatos', 'adulto', 'natural', 'sin colorantes'],
        isActive: true,
        isFeatured: false,
        rating: {
          average: 0,
          count: 0
        }
      }
    ];

    console.log('🆕 Agregando nuevos productos...');
    
    for (const productData of newProducts) {
      try {
        const existingProduct = await Product.findOne({ name: productData.name });
        if (!existingProduct) {
          await Product.create(productData);
          console.log(`✅ Producto creado: ${productData.name}`);
        } else {
          console.log(`⚠️ Producto ya existe: ${productData.name}`);
        }
      } catch (error) {
        console.error(`❌ Error creando ${productData.name}:`, error.message);
      }
    }

    console.log('🎉 ¡Proceso completado!');
    
  } catch (error) {
    console.error('❌ Error general:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
}

addNewProducts();
