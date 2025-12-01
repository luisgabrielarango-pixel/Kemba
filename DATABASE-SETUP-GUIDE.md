# Configuración de Base de Datos MongoDB para Kemba Pet Store

## 📋 Pasos para configurar la base de datos

### 1. Crear la colección de usuarios
En MongoDB Compass o MongoDB Shell, ejecuta:

```javascript
// Crear colección de usuarios
db.createCollection("users");

// Crear índices únicos
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "createdAt": -1 });
```

### 2. Importar datos de usuarios de ejemplo
1. Ve a MongoDB Compass
2. Selecciona tu base de datos "Kemba" 
3. Haz clic en la colección "users"
4. Haz clic en "ADD DATA" > "Import JSON or CSV file"
5. Selecciona el archivo `users-sample-data.json`
6. Haz clic en "Import"

### 3. Crear colección de productos (si no existe)
```javascript
db.createCollection("products");

// Crear índices para búsqueda optimizada
db.products.createIndex({ "name": "text", "description": "text" });
db.products.createIndex({ "category": 1, "petType": 1 });
db.products.createIndex({ "price": 1 });
db.products.createIndex({ "isActive": 1, "isFeatured": 1 });
```

### 4. Crear colección de categorías
```javascript
db.createCollection("categories");

db.categories.insertMany([
  {
    "name": "Alimentos",
    "description": "Alimentos balanceados y treats para todas las mascotas",
    "icon": "🍖",
    "image": "https://via.placeholder.com/300x200/8b5fbf/white?text=Alimentos",
    "subcategories": ["Alimento Seco", "Alimento Húmedo", "Treats", "Suplementos"],
    "petTypes": ["perro", "gato", "ave", "pez"],
    "isActive": true,
    "sortOrder": 1,
    "createdAt": new Date()
  },
  {
    "name": "Juguetes",
    "description": "Juguetes divertidos y educativos para el entretenimiento de tu mascota",
    "icon": "🎾",
    "image": "https://via.placeholder.com/300x200/8b5fbf/white?text=Juguetes", 
    "subcategories": ["Interactivos", "Peluches", "Cuerdas", "Pelotas"],
    "petTypes": ["perro", "gato"],
    "isActive": true,
    "sortOrder": 2,
    "createdAt": new Date()
  },
  {
    "name": "Higiene",
    "description": "Productos de limpieza e higiene para mantener a tu mascota saludable",
    "icon": "🧴",
    "image": "https://via.placeholder.com/300x200/8b5fbf/white?text=Higiene",
    "subcategories": ["Shampoos", "Arena", "Toallitas", "Cepillos"],
    "petTypes": ["perro", "gato"],
    "isActive": true,
    "sortOrder": 3,
    "createdAt": new Date()
  },
  {
    "name": "Accesorios",
    "description": "Collares, correas, camas y otros accesorios esenciales",
    "icon": "🎀",
    "image": "https://via.placeholder.com/300x200/8b5fbf/white?text=Accesorios",
    "subcategories": ["Collares", "Correas", "Camas", "Transportadores"],
    "petTypes": ["perro", "gato"],
    "isActive": true,
    "sortOrder": 4,
    "createdAt": new Date()
  }
]);
```

### 5. Crear colecciones adicionales
```javascript
// Órdenes/Pedidos
db.createCollection("orders");

// Carritos de compras
db.createCollection("carts");

// Listas de deseos
db.createCollection("wishlists");

// Reseñas de productos
db.createCollection("reviews");

// Marcas
db.createCollection("brands");
```

## 🔐 Usuarios de prueba creados

| Email | Contraseña | Rol | Membresía |
|-------|------------|-----|-----------|
| admin@kemba.com | admin123 | admin | vip |
| maria.garcia@example.com | user123 | customer | premium |
| carlos.lopez@example.com | user123 | customer | basic |
| ana.martinez@example.com | user123 | customer | vip |
| pedro.sanchez@example.com | user123 | customer | basic |

## 📊 Estructura de datos del usuario

Cuando un usuario se registra, se guarda la siguiente información:

```json
{
  "_id": "ObjectId",
  "firstName": "Nombre",
  "lastName": "Apellido", 
  "email": "email@ejemplo.com",
  "password": "hash_encriptado",
  "phone": "+34 612 345 678",
  "address": {
    "street": "Calle Principal 123",
    "city": "Madrid", 
    "state": "Madrid",
    "zipCode": "28001",
    "country": "España"
  },
  "role": "customer",
  "membershipType": "basic",
  "preferences": {
    "petTypes": ["perro", "gato"],
    "notifications": {
      "email": true,
      "sms": false, 
      "promotions": true
    }
  },
  "orders": [],
  "wishlist": [],
  "cart": [],
  "isActive": true,
  "emailVerified": false,
  "createdAt": "2025-12-01T...",
  "updatedAt": "2025-12-01T..."
}
```

## 🔧 Funcionalidades que esto habilita

✅ **Registro de usuarios** - Con información completa
✅ **Login/Logout** - Autenticación JWT
✅ **Perfiles de usuario** - Datos personales y preferencias
✅ **Carritos de compras** - Persistentes entre sesiones
✅ **Lista de deseos** - Productos favoritos
✅ **Historial de pedidos** - Seguimiento de compras
✅ **Preferencias** - Tipos de mascotas y notificaciones
✅ **Membresías** - Basic, Premium, VIP
✅ **Direcciones** - Para envíos

## ⚡ Próximos pasos

1. Importar los datos de usuarios de ejemplo
2. Probar el registro de nuevos usuarios
3. Verificar que el login funciona correctamente
4. Añadir más productos si es necesario
