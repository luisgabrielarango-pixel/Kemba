require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Brand = require('./models/Brand');

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI);

async function addNewProducts() {
  try {
    console.log('🔄 Conectando a MongoDB...');
    
    // Buscar categorías y marcas existentes
    const alimentoCategory = await Category.findOne({ name: 'Alimento' });
    console.log('📂 Categoría encontrada:', alimentoCategory?.name);
    
    // Buscar marcas o crearlas si no existen
    let chunkyBrand = await Brand.findOne({ name: 'Chunky' });
    if (!chunkyBrand) {
      chunkyBrand = await Brand.create({
        name: 'Chunky',
        description: 'Alimento premium para mascotas',
        logo: '/images/brands/chunky-logo.png'
      });
    }

    let nutrecanBrand = await Brand.findOne({ name: 'Nutrecan' });
    if (!nutrecanBrand) {
      nutrecanBrand = await Brand.create({
        name: 'Nutrecan',
        description: 'Nutrición especializada para perros',
        logo: '/images/brands/nutrecan-logo.png'
      });
    }

    let nutranuggBrand = await Brand.findOne({ name: 'Nutra Nuggets' });
    if (!nutranuggBrand) {
      nutranuggBrand = await Brand.create({
        name: 'Nutra Nuggets',
        description: 'Alimento balanceado para mascotas',
        logo: '/images/brands/nutranugg-logo.png'
      });
    }

    let maxBrand = await Brand.findOne({ name: 'Max' });
    if (!maxBrand) {
      maxBrand = await Brand.create({
        name: 'Max',
        description: 'Alimento completo y balanceado',
        logo: '/images/brands/max-logo.png'
      });
    }

    let purinaBrand = await Brand.findOne({ name: 'Purina' });
    if (!purinaBrand) {
      purinaBrand = await Brand.create({
        name: 'Purina',
        description: 'Marca líder en nutrición para mascotas',
        logo: '/images/brands/purina-logo.png'
      });
    }

    let gatiBrand = await Brand.findOne({ name: 'Gati' });
    if (!gatiBrand) {
      gatiBrand = await Brand.create({
        name: 'Gati',
        description: 'Alimento especializado para gatos',
        logo: '/images/brands/gati-logo.png'
      });
    }

    let whiskasBrand = await Brand.findOne({ name: 'Whiskas' });
    if (!whiskasBrand) {
      whiskasBrand = await Brand.create({
        name: 'Whiskas',
        description: 'Nutrición completa para gatos',
        logo: '/images/brands/whiskas-logo.png'
      });
    }

    let monelloBrand = await Brand.findOne({ name: 'Monello' });
    if (!monelloBrand) {
      monelloBrand = await Brand.create({
        name: 'Monello',
        description: 'Alimento super premium para mascotas',
        logo: '/images/brands/monello-logo.png'
      });
    }

    // Productos nuevos basados en las imágenes
    const newProducts = [
      {
        name: 'Chunky Adulto Pollo y Cereales',
        description: 'Alimento completo y balanceado para perros adultos, elaborado con pollo y cereales para una nutrición óptima.',
        shortDescription: 'Alimento premium para perros adultos con pollo',
        price: 45900,
        originalPrice: 52900,
        discount: 13,
        category: alimentoCategory._id,
        brand: chunkyBrand._id,
        images: ['/images/products/chunky-adult-pollo.jpg'],
        stock: 25,
        weight: '15kg',
        sku: 'CHU-ADU-POL-15',
        features: [
          'Rico en proteínas de pollo',
          'Cereales para energía',
          'Vitaminas y minerales',
          'Fortalece el sistema inmune'
        ],
        tags: ['adulto', 'pollo', 'cereales', 'premium'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Chunky Adulto Carne y Cereales',
        description: 'Delicioso alimento para perros adultos con carne de res y cereales, proporcionando todos los nutrientes necesarios.',
        shortDescription: 'Alimento premium con carne para perros adultos',
        price: 43900,
        originalPrice: 49900,
        discount: 12,
        category: dogCategory._id,
        brand: chunkyBrand._id,
        images: ['/images/products/chunky-adult-carne.jpg'],
        stock: 30,
        weight: '15kg',
        sku: 'CHU-ADU-CAR-15',
        features: [
          'Proteína de carne de res',
          'Cereales nutritivos',
          'Omega 3 y 6',
          'Digestión saludable'
        ],
        tags: ['adulto', 'carne', 'cereales', 'premium'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Chunky Cachorro Premium',
        description: 'Alimento especialmente formulado para cachorros en crecimiento, con todos los nutrientes esenciales para su desarrollo.',
        shortDescription: 'Alimento premium para cachorros en crecimiento',
        price: 38900,
        originalPrice: 44900,
        discount: 13,
        category: dogCategory._id,
        brand: chunkyBrand._id,
        images: ['/images/products/chunky-cachorro.jpg'],
        stock: 20,
        weight: '8kg',
        sku: 'CHU-CAC-PRE-08',
        features: [
          'Especial para cachorros',
          'DHA para desarrollo cerebral',
          'Calcio para huesos fuertes',
          'Fácil digestión'
        ],
        tags: ['cachorro', 'premium', 'crecimiento', 'DHA'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Nutrecan Premium Croquetas Adultos',
        description: 'Croquetas premium para perros adultos, formuladas con ingredientes de alta calidad para una nutrición completa.',
        shortDescription: 'Croquetas premium para perros adultos',
        price: 67900,
        originalPrice: 74900,
        discount: 9,
        category: dogCategory._id,
        brand: nutrecanBrand._id,
        images: ['/images/products/nutrecan-adultos.jpg'],
        stock: 15,
        weight: '18kg',
        sku: 'NUT-ADU-CRO-18',
        features: [
          'Ingredientes premium',
          'Proteína de alta calidad',
          'Antioxidantes naturales',
          'Pelaje brillante y saludable'
        ],
        tags: ['adulto', 'premium', 'croquetas', 'antioxidantes'],
        isActive: true,
        isFeatured: false
      },
      {
        name: 'Nutra Nuggets Maintenance Adultos',
        description: 'Alimento de mantenimiento para perros adultos activos, con balance perfecto de proteínas y nutrientes.',
        shortDescription: 'Alimento de mantenimiento para perros activos',
        price: 89900,
        originalPrice: 99900,
        discount: 10,
        category: dogCategory._id,
        brand: nutranuggBrand._id,
        images: ['/images/products/nutra-nuggets-maintenance.jpg'],
        stock: 12,
        weight: '15kg',
        sku: 'NUN-MAN-ADU-15',
        features: [
          'Para perros activos',
          'Balance nutricional perfecto',
          'Energía sostenida',
          'Digestibilidad superior'
        ],
        tags: ['adulto', 'activo', 'mantenimiento', 'energía'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Max Premium Adultos',
        description: 'Nueva fórmula mejorada de Max para perros adultos, con mejor digestibilidad y sabor irresistible.',
        shortDescription: 'Nueva fórmula Max para perros adultos',
        price: 54900,
        originalPrice: 62900,
        discount: 13,
        category: dogCategory._id,
        brand: maxBrand._id,
        images: ['/images/products/max-premium-adultos.jpg'],
        stock: 18,
        weight: '15kg',
        sku: 'MAX-PRE-ADU-15',
        features: [
          'Nueva fórmula mejorada',
          'Mejor digestibilidad',
          'Sabor irresistible',
          'Nutrición completa'
        ],
        tags: ['adulto', 'nueva fórmula', 'premium', 'digestible'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Nutrecan Premium Adultos Morado',
        description: 'Fórmula premium de Nutrecan para perros adultos grandes, con proteínas de alta calidad y condroprotectores.',
        shortDescription: 'Premium para perros adultos grandes',
        price: 78900,
        originalPrice: 87900,
        discount: 10,
        category: dogCategory._id,
        brand: nutrecanBrand._id,
        images: ['/images/products/nutrecan-premium-morado.jpg'],
        stock: 10,
        weight: '20kg',
        sku: 'NUT-PRE-GRA-20',
        features: [
          'Para razas grandes',
          'Condroprotectores',
          'Articulaciones saludables',
          'Proteína premium'
        ],
        tags: ['adulto', 'razas grandes', 'articulaciones', 'premium'],
        isActive: true,
        isFeatured: false
      },
      {
        name: 'Purina Cat Chow + Felix Combo',
        description: 'Combo especial de alimentación para gatos: Cat Chow alimento seco + sobres húmedos Felix para una nutrición completa.',
        shortDescription: 'Combo Cat Chow + Felix para gatos',
        price: 89900,
        originalPrice: 104900,
        discount: 14,
        category: catCategory._id,
        brand: purinaBrand._id,
        images: ['/images/products/purina-cat-chow-felix.jpg'],
        stock: 25,
        weight: 'Combo: 8kg + 12 sobres',
        sku: 'PUR-CAT-FEL-CMB',
        features: [
          'Combo completo',
          'Alimento seco + húmedo',
          'Nutrición balanceada',
          'Variedad de sabores'
        ],
        tags: ['gatos', 'combo', 'seco', 'húmedo'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Gati Premium Gatitos',
        description: 'Alimento especial para gatitos desde el destete hasta el año de edad, con DHA y nutrientes esenciales para su crecimiento.',
        shortDescription: 'Alimento premium para gatitos en crecimiento',
        price: 24900,
        originalPrice: 29900,
        discount: 17,
        category: catCategory._id,
        brand: gatiBrand._id,
        images: ['/images/products/gati-gatitos.jpg'],
        stock: 35,
        weight: '1kg',
        sku: 'GAT-GAT-PRE-01',
        features: [
          'Especial para gatitos',
          'DHA para desarrollo cerebral',
          'Fácil digestión',
          'Crecimiento saludable'
        ],
        tags: ['gatitos', 'crecimiento', 'DHA', 'premium'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Whiskas Adulto Carne y Pollo',
        description: 'Delicioso alimento para gatos adultos con sabores de carne y pollo, proporcionando nutrición completa y balanceada.',
        shortDescription: 'Alimento Whiskas para gatos adultos',
        price: 34900,
        originalPrice: 39900,
        discount: 13,
        category: catCategory._id,
        brand: whiskasBrand._id,
        images: ['/images/products/whiskas-adulto-carne.jpg'],
        stock: 28,
        weight: '1.4kg',
        sku: 'WHI-ADU-CAR-1.4',
        features: [
          'Sabor carne y pollo',
          'Nutrición completa',
          'Para gatos adultos',
          'Vitaminas esenciales'
        ],
        tags: ['gatos', 'adulto', 'carne', 'pollo'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Monello Premium Salmón Gatos',
        description: 'Alimento super premium para gatos con salmón, rico en Omega 3, ideal para el cuidado del pelaje y la piel.',
        shortDescription: 'Super premium con salmón para gatos',
        price: 45900,
        originalPrice: 52900,
        discount: 13,
        category: catCategory._id,
        brand: monelloBrand._id,
        images: ['/images/products/monello-salmon-gatos.jpg'],
        stock: 15,
        weight: '3kg',
        sku: 'MON-SAL-GAT-03',
        features: [
          'Rico en salmón',
          'Omega 3 para pelaje',
          'Super premium',
          'Piel y pelaje saludables'
        ],
        tags: ['gatos', 'salmón', 'omega3', 'super premium'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Gatsy Adulto Completo',
        description: 'Alimento completo y balanceado para gatos adultos, con ingredientes naturales y sin colorantes artificiales.',
        shortDescription: 'Alimento completo natural para gatos',
        price: 28900,
        originalPrice: 33900,
        discount: 15,
        category: catCategory._id,
        brand: purinaBrand._id,
        images: ['/images/products/gatsy-adulto.jpg'],
        stock: 22,
        weight: '7kg',
        sku: 'GAT-ADU-COM-07',
        features: [
          'Ingredientes naturales',
          'Sin colorantes artificiales',
          'Nutrición balanceada',
          'Para gatos adultos'
        ],
        tags: ['gatos', 'adulto', 'natural', 'sin colorantes'],
        isActive: true,
        isFeatured: false
      }
    ];

    console.log('🆕 Agregando nuevos productos...');
    
    for (const productData of newProducts) {
      const existingProduct = await Product.findOne({ sku: productData.sku });
      if (!existingProduct) {
        await Product.create(productData);
        console.log(`✅ Producto creado: ${productData.name}`);
      } else {
        console.log(`⚠️ Producto ya existe: ${productData.name}`);
      }
    }

    console.log('🎉 ¡Todos los productos han sido agregados exitosamente!');
    
  } catch (error) {
    console.error('❌ Error al agregar productos:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
}

addNewProducts();
