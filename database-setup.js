// Script para configurar la base de datos MongoDB
// Ejecuta este script en MongoDB Compass o MongoDB Shell

// 1. Colección de usuarios
db.createCollection("users");

// Insertar algunos usuarios de ejemplo
db.users.insertMany([
  {
    _id: ObjectId(),
    email: "admin@kemba.com",
    password: "$2b$10$rQYJZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZ", // password: admin123
    firstName: "Admin",
    lastName: "Kemba",
    phone: "+1234567890",
    address: {
      street: "123 Pet Street",
      city: "Pet City",
      state: "PC",
      zipCode: "12345",
      country: "USA"
    },
    role: "admin",
    membershipType: "vip",
    preferences: {
      petTypes: ["perro", "gato"],
      notifications: {
        email: true,
        sms: false,
        promotions: true
      }
    },
    orders: [],
    wishlist: [],
    cart: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
    emailVerified: true
  },
  {
    _id: ObjectId(),
    email: "usuario@example.com",
    password: "$2b$10$rQYJZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZvZ", // password: user123
    firstName: "María",
    lastName: "García",
    phone: "+9876543210",
    address: {
      street: "456 Animal Ave",
      city: "Pet Town",
      state: "PT",
      zipCode: "54321",
      country: "España"
    },
    role: "customer",
    membershipType: "basic",
    preferences: {
      petTypes: ["gato"],
      notifications: {
        email: true,
        sms: true,
        promotions: false
      }
    },
    orders: [],
    wishlist: [],
    cart: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
    emailVerified: true
  }
]);

// 2. Colección de productos (si no existe)
db.createCollection("products");

// Insertar productos de ejemplo para mascotas
db.products.insertMany([
  {
    _id: ObjectId(),
    name: "Alimento Premium para Perros Adultos",
    description: "Alimento balanceado con ingredientes naturales para perros adultos de todas las razas",
    price: 45.99,
    originalPrice: 52.99,
    category: "Alimentos",
    subcategory: "Alimento Seco",
    brand: "Premium Pet",
    images: [
      "https://via.placeholder.com/400x400/8b5fbf/white?text=Dog+Food"
    ],
    stock: 150,
    petType: "perro",
    ageRange: "adulto",
    weight: "15kg",
    ingredients: ["Pollo", "Arroz", "Verduras", "Vitaminas"],
    nutritionalInfo: {
      protein: "28%",
      fat: "15%",
      fiber: "4%",
      moisture: "10%"
    },
    rating: 4.5,
    reviews: 89,
    isActive: true,
    isFeatured: true,
    tags: ["premium", "natural", "adulto"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Arena Sanitaria para Gatos",
    description: "Arena aglomerante con control de olores para gatos de interior",
    price: 18.99,
    originalPrice: 22.99,
    category: "Higiene",
    subcategory: "Arena",
    brand: "Clean Cat",
    images: [
      "https://via.placeholder.com/400x400/8b5fbf/white?text=Cat+Litter"
    ],
    stock: 200,
    petType: "gato",
    weight: "10kg",
    features: ["Aglomerante", "Control de olores", "Baja generación de polvo"],
    rating: 4.3,
    reviews: 156,
    isActive: true,
    isFeatured: false,
    tags: ["higiene", "interior", "aglomerante"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Juguete Interactivo para Perros",
    description: "Pelota interactiva que estimula la mente y mantiene activo a tu perro",
    price: 24.99,
    originalPrice: 29.99,
    category: "Juguetes",
    subcategory: "Interactivos",
    brand: "Play Fun",
    images: [
      "https://via.placeholder.com/400x400/8b5fbf/white?text=Dog+Toy"
    ],
    stock: 75,
    petType: "perro",
    ageRange: "todas",
    material: "Goma natural",
    size: "Mediano",
    features: ["Interactivo", "Resistente", "Estimula la mente"],
    rating: 4.7,
    reviews: 203,
    isActive: true,
    isFeatured: true,
    tags: ["juguete", "interactivo", "mental"],
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// 3. Colección de categorías
db.createCollection("categories");

db.categories.insertMany([
  {
    _id: ObjectId(),
    name: "Alimentos",
    description: "Alimentos balanceados y treats para todas las mascotas",
    icon: "🍖",
    image: "https://via.placeholder.com/300x200/8b5fbf/white?text=Alimentos",
    subcategories: ["Alimento Seco", "Alimento Húmedo", "Treats", "Suplementos"],
    petTypes: ["perro", "gato", "ave", "pez"],
    isActive: true,
    sortOrder: 1,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Juguetes",
    description: "Juguetes divertidos y educativos para el entretenimiento de tu mascota",
    icon: "🎾",
    image: "https://via.placeholder.com/300x200/8b5fbf/white?text=Juguetes",
    subcategories: ["Interactivos", "Peluches", "Cuerdas", "Pelotas"],
    petTypes: ["perro", "gato"],
    isActive: true,
    sortOrder: 2,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Higiene",
    description: "Productos de limpieza e higiene para mantener a tu mascota saludable",
    icon: "🧴",
    image: "https://via.placeholder.com/300x200/8b5fbf/white?text=Higiene",
    subcategories: ["Shampoos", "Arena", "Toallitas", "Cepillos"],
    petTypes: ["perro", "gato"],
    isActive: true,
    sortOrder: 3,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Accesorios",
    description: "Collares, correas, camas y otros accesorios esenciales",
    icon: "🎀",
    image: "https://via.placeholder.com/300x200/8b5fbf/white?text=Accesorios",
    subcategories: ["Collares", "Correas", "Camas", "Transportadores"],
    petTypes: ["perro", "gato"],
    isActive: true,
    sortOrder: 4,
    createdAt: new Date()
  }
]);

// 4. Colección de marcas
db.createCollection("brands");

db.brands.insertMany([
  {
    _id: ObjectId(),
    name: "Premium Pet",
    description: "Alimentos premium para mascotas exigentes",
    logo: "https://via.placeholder.com/150x80/8b5fbf/white?text=Premium+Pet",
    website: "https://premiumpet.com",
    country: "España",
    specialties: ["Alimentos", "Suplementos"],
    isActive: true,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Clean Cat",
    description: "Productos de higiene especializados para gatos",
    logo: "https://via.placeholder.com/150x80/8b5fbf/white?text=Clean+Cat",
    website: "https://cleancat.com",
    country: "Francia",
    specialties: ["Higiene", "Arena"],
    isActive: true,
    createdAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Play Fun",
    description: "Juguetes innovadores para el entretenimiento de mascotas",
    logo: "https://via.placeholder.com/150x80/8b5fbf/white?text=Play+Fun",
    website: "https://playfun.com",
    country: "Alemania",
    specialties: ["Juguetes", "Entretenimiento"],
    isActive: true,
    createdAt: new Date()
  }
]);

// 5. Colección de órdenes/pedidos
db.createCollection("orders");

// 6. Colección de carritos de compras
db.createCollection("carts");

// 7. Colección de wishlist (lista de deseos)
db.createCollection("wishlists");

// 8. Colección de reseñas
db.createCollection("reviews");

// Crear índices para mejorar rendimiento
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "createdAt": -1 });
db.products.createIndex({ "name": "text", "description": "text" });
db.products.createIndex({ "category": 1, "petType": 1 });
db.products.createIndex({ "price": 1 });
db.products.createIndex({ "isActive": 1, "isFeatured": 1 });

console.log("✅ Base de datos configurada correctamente!");
console.log("📊 Colecciones creadas:");
console.log("   - users (con 2 usuarios de ejemplo)");
console.log("   - products (con 3 productos de ejemplo)"); 
console.log("   - categories (con 4 categorías)");
console.log("   - brands (con 3 marcas)");
console.log("   - orders");
console.log("   - carts");
console.log("   - wishlists");
console.log("   - reviews");
console.log("🔍 Índices creados para optimizar consultas");
