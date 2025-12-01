require('dotenv').config();
const mongoose = require('mongoose');

const dropIndexes = async () => {
  try {
    console.log('🔄 Conectando a MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB conectado');
    
    const db = mongoose.connection.db;
    
    // Verificar si la colección exists
    const collections = await db.collections();
    const productsExists = collections.some(col => col.collectionName === 'products');
    
    if (productsExists) {
      console.log('🗑️  Eliminando índices problemáticos de productos...');
      try {
        await db.collection('products').dropIndex('variants.sku_1');
        console.log('✅ Índice variants.sku_1 eliminado');
      } catch (error) {
        console.log('ℹ️  Índice variants.sku_1 no existe o ya fue eliminado');
      }
    } else {
      console.log('ℹ️  Colección products no existe');
    }
    
    console.log('🎉 Limpieza de índices completada');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
};

dropIndexes();
