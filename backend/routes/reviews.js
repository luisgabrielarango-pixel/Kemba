const express = require('express');
const Review = require('../models/Review');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Obtener todas las reseñas de un producto
router.get('/products/:productId/reviews', async (req, res) => {
  try {
    const { productId } = req.params;
    const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc' } = req.query;

    const reviews = await Review.find({ 
      product: productId, 
      isVisible: true 
    })
    .populate('user', 'firstName lastName')
    .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);

    const total = await Review.countDocuments({ 
      product: productId, 
      isVisible: true 
    });

    res.json({
      reviews,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error getting reviews:', error);
    res.status(500).json({ message: 'Error al obtener las reseñas' });
  }
});

// Crear una nueva reseña
router.post('/products/:productId/reviews', auth, async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id;

    // Validar datos
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ 
        message: 'La calificación debe estar entre 1 y 5' 
      });
    }

    if (!comment || comment.trim().length === 0) {
      return res.status(400).json({ 
        message: 'El comentario es requerido' 
      });
    }

    if (comment.length > 500) {
      return res.status(400).json({ 
        message: 'El comentario no puede tener más de 500 caracteres' 
      });
    }

    // Verificar que el producto existe
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    // Verificar si el usuario ya ha reseñado este producto
    const existingReview = await Review.findOne({ 
      user: userId, 
      product: productId 
    });

    if (existingReview) {
      return res.status(400).json({ 
        message: 'Ya has escrito una reseña para este producto' 
      });
    }

    // Crear la reseña
    const review = new Review({
      user: userId,
      product: productId,
      rating: parseInt(rating),
      comment: comment.trim()
    });

    await review.save();

    // Poblar los datos del usuario para la respuesta
    await review.populate('user', 'firstName lastName');

    res.status(201).json({
      message: 'Reseña creada exitosamente',
      review
    });

  } catch (error) {
    console.error('Error creating review:', error);
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'Ya has escrito una reseña para este producto' 
      });
    }
    res.status(500).json({ message: 'Error al crear la reseña' });
  }
});

// Actualizar una reseña
router.put('/reviews/:reviewId', auth, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id;

    // Validar datos
    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({ 
        message: 'La calificación debe estar entre 1 y 5' 
      });
    }

    if (comment && comment.length > 500) {
      return res.status(400).json({ 
        message: 'El comentario no puede tener más de 500 caracteres' 
      });
    }

    const review = await Review.findById(reviewId);
    
    if (!review) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    // Verificar que el usuario es el propietario de la reseña
    if (review.user.toString() !== userId) {
      return res.status(403).json({ 
        message: 'No tienes permiso para editar esta reseña' 
      });
    }

    // Actualizar la reseña
    if (rating) review.rating = rating;
    if (comment !== undefined) review.comment = comment.trim();

    await review.save();
    await review.populate('user', 'firstName lastName');

    res.json({
      message: 'Reseña actualizada exitosamente',
      review
    });

  } catch (error) {
    console.error('Error updating review:', error);
    res.status(500).json({ message: 'Error al actualizar la reseña' });
  }
});

// Eliminar una reseña
router.delete('/reviews/:reviewId', auth, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user.id;

    const review = await Review.findById(reviewId);
    
    if (!review) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    // Verificar que el usuario es el propietario de la reseña
    if (review.user.toString() !== userId) {
      return res.status(403).json({ 
        message: 'No tienes permiso para eliminar esta reseña' 
      });
    }

    await review.deleteOne();

    res.json({ message: 'Reseña eliminada exitosamente' });

  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ message: 'Error al eliminar la reseña' });
  }
});

// Marcar reseña como útil
router.post('/reviews/:reviewId/helpful', auth, async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findByIdAndUpdate(
      reviewId,
      { $inc: { helpfulVotes: 1 } },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    res.json({ 
      message: 'Voto registrado exitosamente',
      helpfulVotes: review.helpfulVotes
    });

  } catch (error) {
    console.error('Error voting review:', error);
    res.status(500).json({ message: 'Error al votar la reseña' });
  }
});

// Reportar reseña
router.post('/reviews/:reviewId/report', auth, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user.id;

    const review = await Review.findById(reviewId);
    
    if (!review) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    // Verificar si el usuario ya reportó esta reseña
    if (review.reportedBy.includes(userId)) {
      return res.status(400).json({ 
        message: 'Ya has reportado esta reseña' 
      });
    }

    review.reportedBy.push(userId);
    await review.save();

    res.json({ message: 'Reseña reportada exitosamente' });

  } catch (error) {
    console.error('Error reporting review:', error);
    res.status(500).json({ message: 'Error al reportar la reseña' });
  }
});

module.exports = router;
