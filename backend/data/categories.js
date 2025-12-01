// Categorías para Kemba Pet Store
const categories = [
  {
    id: 1,
    name: "Alimento",
    icon: "🍖",
    description: "Alimentos balanceados y premium para todas las edades",
    subcategories: [
      { id: 11, name: "Concentrado", count: 156 },
      { id: 12, name: "Húmedo", count: 89 },
      { id: 13, name: "Natural", count: 34 },
      { id: 14, name: "Prescripción Seco", count: 23 },
      { id: 15, name: "Prescripción Húmedo", count: 18 }
    ],
    totalProducts: 320,
    image: "/images/category-alimento.jpg",
    color: "#f4a261"
  },
  {
    id: 2,
    name: "Juguetes",
    icon: "🎾",
    description: "Juguetes divertidos e interactivos para el entretenimiento",
    subcategories: [
      { id: 21, name: "Peluches", count: 67 },
      { id: 22, name: "Interactivos", count: 45 },
      { id: 23, name: "Mordedores y cuerdas", count: 89 },
      { id: 24, name: "Pelotas y lanzadores", count: 34 },
      { id: 25, name: "Rascadores y gimnasios", count: 23 }
    ],
    totalProducts: 258,
    image: "/images/category-juguetes.jpg",
    color: "#e76f51"
  },
  {
    id: 3,
    name: "Farmapet",
    icon: "💊",
    description: "Productos farmacéuticos y de salud para mascotas",
    subcategories: [
      { id: 31, name: "Desparasitantes", count: 45 },
      { id: 32, name: "Suplementos y vitaminas", count: 67 },
      { id: 33, name: "Analgésicos y otros", count: 23 },
      { id: 34, name: "Antibióticos", count: 12 },
      { id: 35, name: "Antiinflamatorios", count: 18 },
      { id: 36, name: "Antipulgas y antigarrapatas", count: 89 },
      { id: 37, name: "Articulaciones", count: 34 }
    ],
    totalProducts: 288,
    image: "/images/category-farmapet.jpg",
    color: "#2d5a4a"
  },
  {
    id: 4,
    name: "Accesorios",
    icon: "🎒",
    description: "Accesorios esenciales para el cuidado y comodidad",
    subcategories: [
      { id: 41, name: "Collares y bozales", count: 78 },
      { id: 42, name: "Arneses y pecheras", count: 56 },
      { id: 43, name: "Correas", count: 67 },
      { id: 44, name: "Comederos y bebederos", count: 89 },
      { id: 45, name: "Ropa", count: 45 },
      { id: 46, name: "Camas y Complementos", count: 34 },
      { id: 47, name: "Guacales y maletines", count: 23 },
      { id: 48, name: "Areneros y palas", count: 12 }
    ],
    totalProducts: 404,
    image: "/images/category-accesorios.jpg",
    color: "#4a7c59"
  },
  {
    id: 5,
    name: "Cuidado e Higiene",
    icon: "🛁",
    description: "Productos para mantener la higiene y salud de tu mascota",
    subcategories: [
      { id: 51, name: "Shampoos y jabones", count: 67 },
      { id: 52, name: "Hogar y entrenamiento", count: 45 },
      { id: 53, name: "Pañitos, pañales y tapetes", count: 34 },
      { id: 54, name: "Bolsas y residuos", count: 78 },
      { id: 55, name: "Cuidado oral", count: 23 },
      { id: 56, name: "Cuidado de patitas y piel", count: 56 },
      { id: 57, name: "Colonias y perfumes", count: 12 }
    ],
    totalProducts: 315,
    image: "/images/category-cuidado.jpg",
    color: "#f4a261"
  },
  {
    id: 6,
    name: "Snacks",
    icon: "🦴",
    description: "Premios y snacks deliciosos para consentir a tu mascota",
    subcategories: [
      { id: 61, name: "Huesos y mordiscos", count: 89 },
      { id: 62, name: "Galletas y premios", count: 67 },
      { id: 63, name: "Snacks funcionales", count: 45 }
    ],
    totalProducts: 201,
    image: "/images/category-snacks.jpg",
    color: "#e76f51"
  },
  {
    id: 7,
    name: "Marcas Exclusivas",
    icon: "⭐",
    description: "Productos exclusivos de marcas premium",
    subcategories: [
      { id: 71, name: "Kemba Premium", count: 45 },
      { id: 72, name: "Colección Especial", count: 23 }
    ],
    totalProducts: 68,
    image: "/images/category-exclusivas.jpg",
    color: "#2d5a4a"
  },
  {
    id: 8,
    name: "imPETibles",
    icon: "💎",
    description: "Los productos más exclusivos y premium",
    subcategories: [
      { id: 81, name: "Edición Limitada", count: 12 },
      { id: 82, name: "Premium Collection", count: 8 }
    ],
    totalProducts: 20,
    image: "/images/category-impetibles.jpg",
    color: "#4a7c59"
  }
];

module.exports = categories;
