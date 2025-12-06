// Actualizar las imágenes de los productos con URLs más específicas
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGODB_URI);

async function updateProductImages() {
  try {
    console.log('🔄 Actualizando imágenes de productos...');
    
    const imageUrls = {
      'Chunky Adulto Pollo y Cereales': 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop',
      'Chunky Adulto Carne y Cereales': 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop',
      'Chunky Cachorro Premium': 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop',
      'Nutrecan Premium Croquetas Adultos': 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400&h=400&fit=crop',
      'Nutra Nuggets Maintenance Adultos': 'https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?w=400&h=400&fit=crop',
      'Max Premium Adultos': 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400&h=400&fit=crop',
      'Nutrecan Premium Adultos Morado': 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop&sat=2',
      'Purina Cat Chow + Felix Combo': 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop',
      'Gati Premium Gatitos': 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=400&h=400&fit=crop',
      'Whiskas Adulto Carne y Pollo': 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=400&fit=crop',
      'Monello Premium Salmón Gatos': 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&h=400&fit=crop',
      'Gatsy Adulto Completo': 'https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=400&h=400&fit=crop'
    };

    for (const [productName, imageUrl] of Object.entries(imageUrls)) {
      await Product.findOneAndUpdate(
        { name: productName },
        {
          'images.0.url': imageUrl
        }
      );
      console.log(`✅ Imagen actualizada para: ${productName}`);
    }

    console.log('🎉 ¡Todas las imágenes han sido actualizadas!');
    
  } catch (error) {
    console.error('❌ Error actualizando imágenes:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
}

updateProductImages();
