require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/database');

// Importar modelos
const Product = require('./models/Product');
const Category = require('./models/Category');
const Brand = require('./models/Brand');

// Importar datos
const productsData = require('./data/products');
const categoriesData = require('./data/categories');
const brandsData = require('./data/brands');

const seedDatabase = async () => {
  try {
    console.log('🌱 Iniciando seeding de la base de datos...');
    
    // Conectar a la base de datos
    await connectDB();
    
    // Limpiar colecciones existentes
    console.log('🗑️  Limpiando colecciones existentes...');
    await Product.deleteMany({});
    await Category.deleteMany({});
    await Brand.deleteMany({});
    
    // Insertar categorías
    console.log('📁 Insertando categorías...');
    const categoryPromises = categoriesData.map(categoryData => {
      const category = new Category({
        name: categoryData.name,
        description: categoryData.description || `Productos de ${categoryData.name}`,
        image: {
          url: categoryData.image || '',
          alt: categoryData.name
        },
        icon: categoryData.icon || '',
        animals: ['Perro', 'Gato', 'Universal'], // Por defecto
        isActive: true,
        isFeatured: categoryData.featured || false,
        sortOrder: categoryData.id || 0,
        metaTitle: categoryData.name,
        metaDescription: `Encuentra los mejores productos de ${categoryData.name} para tu mascota`,
        keywords: [categoryData.name.toLowerCase(), 'mascotas', 'kemba']
      });
      return category.save();
    });
    
    const categories = await Promise.all(categoryPromises);
    console.log(`✅ ${categories.length} categorías insertadas`);
    
    // Insertar marcas
    console.log('🏷️  Insertando marcas...');
    const brandPromises = brandsData.map(brandData => {
      const brand = new Brand({
        name: brandData.name,
        description: brandData.description || `Productos de calidad de la marca ${brandData.name}`,
        logo: {
          url: brandData.logo || '',
          alt: brandData.name
        },
        categories: ['Alimento', 'Accesorios'], // Por defecto
        animals: ['Perro', 'Gato', 'Universal'],
        isActive: true,
        isFeatured: brandData.featured || false,
        country: brandData.country || 'Colombia',
        sortOrder: brandData.id || 0,
        metaTitle: brandData.name,
        metaDescription: `Productos de ${brandData.name} para mascotas`,
        keywords: [brandData.name.toLowerCase(), 'marca', 'mascotas']
      });
      return brand.save();
    });
    
    const brands = await Promise.all(brandPromises);
    console.log(`✅ ${brands.length} marcas insertadas`);
    
    // Insertar productos
    console.log('📦 Insertando productos...');
    const productPromises = productsData.map(productData => {
      const product = new Product({
        name: productData.name,
        description: productData.description,
        shortDescription: productData.description ? productData.description.substring(0, 200) + '...' : '',
        category: productData.category,
        subcategory: productData.subcategory || 'General',
        animal: productData.animal,
        brand: productData.brand,
        price: productData.price,
        originalPrice: productData.originalPrice || productData.price,
        discount: productData.discount || 0,
        stock: productData.stock || Math.floor(Math.random() * 100) + 10,
        minStock: 5,
        variants: [], // Evitar el problema del índice único
        images: productData.images ? productData.images.map((img, index) => ({
          url: img,
          alt: productData.name,
          isPrimary: index === 0
        })) : [{
          url: `https://picsum.photos/400/400?random=${Math.floor(Math.random() * 1000)}`,
          alt: productData.name,
          isPrimary: true
        }],
        specifications: {
          weight: {
            value: productData.weight || Math.floor(Math.random() * 5) + 0.5,
            unit: 'kg'
          },
          color: productData.color || 'Multicolor'
        },
        features: productData.features || ['Calidad premium', 'Para mascotas'],
        benefits: ['Mejora la salud de tu mascota', 'Fácil de usar'],
        nutritionalInfo: productData.category === 'Alimento' ? {
          protein: Math.floor(Math.random() * 30) + 20,
          fat: Math.floor(Math.random() * 15) + 5,
          fiber: Math.floor(Math.random() * 10) + 2,
          moisture: Math.floor(Math.random() * 12) + 8,
          calories: Math.floor(Math.random() * 400) + 300
        } : undefined,
        isActive: true,
        isNewProduct: productData.isNew || false,
        isFeatured: productData.isFeatured || false,
        isBestSeller: productData.isBestSeller || false,
        rating: {
          average: productData.rating || (Math.random() * 2 + 3), // Entre 3 y 5
          count: Math.floor(Math.random() * 100) + 1
        },
        salesStats: {
          totalSold: Math.floor(Math.random() * 500),
          viewCount: Math.floor(Math.random() * 1000),
          wishlistCount: Math.floor(Math.random() * 50)
        },
        shipping: {
          weight: productData.weight || Math.floor(Math.random() * 5) + 0.5,
          freeShipping: productData.price > 50000,
          shippingClass: 'standard'
        },
        metaTitle: productData.name,
        metaDescription: `${productData.name} - ${productData.description ? productData.description.substring(0, 100) : 'Producto para mascotas'}`,
        keywords: [productData.name.toLowerCase(), productData.brand.toLowerCase(), productData.category.toLowerCase()],
        availableFrom: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      return product.save();
    });
    
    const products = await Promise.all(productPromises);
    console.log(`✅ ${products.length} productos insertados`);
    
    // Actualizar conteos en categorías y marcas
    console.log('🔄 Actualizando estadísticas...');
    
    for (const category of categories) {
      await category.updateProductCount();
    }
    
    for (const brand of brands) {
      await brand.updateStats();
    }
    
    console.log('🎉 ¡Seeding completado exitosamente!');
    console.log(`📊 Resumen:`);
    console.log(`   - ${categories.length} categorías`);
    console.log(`   - ${brands.length} marcas`);
    console.log(`   - ${products.length} productos`);
    
  } catch (error) {
    console.error('❌ Error durante el seeding:', error);
  } finally {
    // Cerrar conexión
    mongoose.connection.close();
    process.exit(0);
  }
};

// Ejecutar si se llama directamente
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
