const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('🔄 Conectando a MongoDB...');
    
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://luchoarango1720_db_user:FWw7hVEaXrychRdq@kemba.qocn2oy.mongodb.net/kemba_db?retryWrites=true&w=majority';
    console.log('🔍 URI de MongoDB:', mongoUri ? 'URI encontrada' : 'URI no encontrada');
    
    const conn = await mongoose.connect(mongoUri);

    console.log(`✅ MongoDB conectado: ${conn.connection.host}`);
    console.log(`📊 Base de datos: ${conn.connection.name}`);
    
    // Eventos de la conexión
    mongoose.connection.on('error', (err) => {
      console.error('❌ Error en MongoDB:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('⚠️  MongoDB desconectado');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('🔄 MongoDB reconectado');
    });

  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error.message);
    process.exit(1);
  }
};

// Manejar el cierre graceful de la aplicación
process.on('SIGINT', async () => {
  try {
    await mongoose.connection.close();
    console.log('🔴 MongoDB desconectado por cierre de aplicación');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error cerrando MongoDB:', error);
    process.exit(1);
  }
});

module.exports = connectDB;
