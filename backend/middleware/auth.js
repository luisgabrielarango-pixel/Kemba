const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    // Obtener token del header Authorization
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        message: 'Acceso denegado. No se encontró token de autenticación.' 
      });
    }

    // Verificar el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'kemba_secret_key');
    
    // Buscar el usuario
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        message: 'Token inválido. Usuario no encontrado.' 
      });
    }

    // Agregar usuario a la request
    req.user = user;
    next();
    
  } catch (error) {
    console.error('Error en middleware de autenticación:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        message: 'Token inválido.' 
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        message: 'Token expirado. Por favor inicia sesión nuevamente.' 
      });
    }
    
    res.status(500).json({ 
      message: 'Error interno del servidor en la autenticación.' 
    });
  }
};

// Middleware opcional - no requiere autenticación pero la verifica si existe
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'kemba_secret_key');
      const user = await User.findById(decoded.id).select('-password');
      
      if (user) {
        req.user = user;
      }
    }
    
    next();
  } catch (error) {
    // En caso de error, simplemente continúa sin usuario
    next();
  }
};

// Middleware para verificar roles específicos
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        message: 'Acceso denegado. Autenticación requerida.' 
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: 'Acceso denegado. No tienes permisos suficientes.' 
      });
    }

    next();
  };
};

// Middleware para verificar si el usuario es el propietario del recurso
const requireOwnership = (getResourceUserId) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ 
          message: 'Acceso denegado. Autenticación requerida.' 
        });
      }

      const resourceUserId = await getResourceUserId(req);
      
      if (req.user._id.toString() !== resourceUserId.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ 
          message: 'Acceso denegado. No tienes permisos para este recurso.' 
        });
      }

      next();
    } catch (error) {
      console.error('Error en middleware de ownership:', error);
      res.status(500).json({ 
        message: 'Error interno del servidor.' 
      });
    }
  };
};

module.exports = {
  auth,
  optionalAuth,
  requireRole,
  requireOwnership
};
