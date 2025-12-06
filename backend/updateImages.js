require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGODB_URI);

async function updateProductImages() {
  try {
    console.log('🔄 Conectando a MongoDB...');
    
    // Mapeo de productos a imágenes específicas
    const imageUpdates = {
      'Chunky Adulto Pollo y Cereales': 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop&crop=center',
      'Chunky Adulto Carne y Cereales': 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=center',
      'Chunky Cachorro Premium': 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop&crop=center',
      'Nutrecan Premium Croquetas Adultos': 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop&crop=center',
      'Nutra Nuggets Maintenance Adultos': 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=center',
      'Max Premium Adultos': 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop&crop=center',
      'Nutrecan Premium Adultos Morado': 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop&crop=center',
      'Purina Cat Chow + Felix Combo': 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop&crop=center',
      'Gati Premium Gatitos': 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop&crop=center',
      'Whiskas Adulto Carne y Pollo': 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop&crop=center',
      'Monello Premium Salmón Gatos': 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop&crop=center',
      'Gatsy Adulto Completo': 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop&crop=center'
    };

    console.log('🖼️ Actualizando imágenes de productos...');

    for (const [productName, imageUrl] of Object.entries(imageUpdates)) {
      try {
        const result = await Product.updateOne(
          { name: productName },
          {
            $set: {
              'images.0.url': imageUrl,
              'images.0.alt': productName,
              'images.0.isPrimary': true
            }
          }
        );
        
        if (result.matchedCount > 0) {
          console.log(`✅ Imagen actualizada para: ${productName}`);
        } else {
          console.log(`⚠️ Producto no encontrado: ${productName}`);
        }
      } catch (error) {
        console.error(`❌ Error actualizando ${productName}:`, error.message);
      }
    }

    console.log('🎉 ¡Imágenes actualizadas exitosamente!');
    
  } catch (error) {
    console.error('❌ Error general:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
}

updateProductImages();
