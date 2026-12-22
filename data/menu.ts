export type MenuItem = {
  id: string;
  name: string;
  category: "Main Dish" | "Sandwich" | "Snack" | "Drink" | "Dessert";
  price: number;
  emoji: string;
  badgeColor: string;
  prepTime: string;
  description: string;
  ingredients: string[];
  featured?: boolean;
  vegetarian?: boolean;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Thiéboudienne Rouge",
    category: "Main Dish",
    price: 2000,
    emoji: "🍛",
    badgeColor: "#fdebd0",
    prepTime: "10 min",
    description:
      "Classic Senegalese broken rice cooked in rich tomato sauce with grilled fish, cassava, carrots, and cabbage.",
    ingredients: ["Broken rice", "Fish", "Tomato", "Cassava", "Carrot", "Cabbage"],
    featured: true,
  },
  {
    id: "m2",
    name: "Yassa Poulet",
    category: "Main Dish",
    price: 1800,
    emoji: "🍗",
    badgeColor: "#fcf3cf",
    prepTime: "8 min",
    description:
      "Marinated grilled chicken simmered with caramelized onions, Dijon mustard, and fresh lemon juice over steamed rice.",
    ingredients: ["Chicken", "Onions", "Lemon", "Mustard", "White rice"],
    featured: true,
  },
  {
    id: "m3",
    name: "Mafé Bœuf",
    category: "Main Dish",
    price: 1800,
    emoji: "🥘",
    badgeColor: "#f6ddcc",
    prepTime: "10 min",
    description:
      "Slow-cooked beef stew in creamy roasted peanut sauce with sweet potatoes and vegetables.",
    ingredients: ["Beef", "Peanut paste", "Sweet potato", "Tomato", "Rice"],
  },
  {
    id: "m4",
    name: "Veggie Bowl",
    category: "Main Dish",
    price: 1500,
    emoji: "🥗",
    badgeColor: "#d5f5e3",
    prepTime: "5 min",
    description:
      "Fresh seasonal greens, roasted chickpeas, avocado, grilled plantains, and citrus vinaigrette.",
    ingredients: ["Lettuce", "Chickpeas", "Avocado", "Plantain", "Citrus dressing"],
    vegetarian: true,
    featured: true,
  },
  {
    id: "m5",
    name: "Grilled Chicken Panini",
    category: "Sandwich",
    price: 1200,
    emoji: "🥪",
    badgeColor: "#ebdef0",
    prepTime: "6 min",
    description:
      "Warm pressed baguette filled with spiced chicken breast, melted cheese, tomatoes, and herb mayo.",
    ingredients: ["Baguette", "Chicken", "Cheese", "Tomato", "Herb mayo"],
  },
  {
    id: "m6",
    name: "Cheese Omelette Wrap",
    category: "Sandwich",
    price: 1000,
    emoji: "🌯",
    badgeColor: "#fef9e7",
    prepTime: "5 min",
    description:
      "Soft tortilla wrap with fluffy herb omelette, cheddar cheese, and fresh crisp lettuce.",
    ingredients: ["Tortilla", "Eggs", "Cheddar", "Lettuce", "Pepper"],
    vegetarian: true,
  },
  {
    id: "m7",
    name: "Fataya & Spicy Sauce",
    category: "Snack",
    price: 500,
    emoji: "🥟",
    badgeColor: "#fadbd8",
    prepTime: "3 min",
    description:
      "Crispy golden pastries stuffed with seasoned fish or beef, served with house tomato-chili sauce.",
    ingredients: ["Pastry dough", "Seasoned filling", "Tomato sauce", "Chili"],
  },
  {
    id: "m8",
    name: "Bissap Frais",
    category: "Drink",
    price: 400,
    emoji: "🥤",
    badgeColor: "#f5b7b1",
    prepTime: "1 min",
    description:
      "Chilled hibiscus flower infusion delicately sweetened with fresh mint leaves and vanilla.",
    ingredients: ["Hibiscus", "Fresh mint", "Vanilla", "Sugar", "Water"],
    vegetarian: true,
  },
  {
    id: "m9",
    name: "Fresh Ginger Juice (Gnamakoudji)",
    category: "Drink",
    price: 500,
    emoji: "🍋",
    badgeColor: "#fdebd0",
    prepTime: "1 min",
    description:
      "Energizing house-pressed ginger juice balanced with pineapple and fresh lime.",
    ingredients: ["Ginger", "Pineapple", "Lime", "Mint"],
    vegetarian: true,
  },
  {
    id: "m10",
    name: "Thiakry Bowl",
    category: "Dessert",
    price: 700,
    emoji: "🍨",
    badgeColor: "#d6eaf8",
    prepTime: "2 min",
    description:
      "Traditional millet couscous dessert served chilled with creamy sweetened yogurt, nutmeg, and raisins.",
    ingredients: ["Millet couscous", "Yogurt", "Nutmeg", "Vanilla", "Raisins"],
    vegetarian: true,
  },
];

export const OPENING_HOURS = [
  { day: "Monday – Thursday", hours: "07:30 – 19:30" },
  { day: "Friday", hours: "07:30 – 18:00" },
  { day: "Saturday", hours: "09:00 – 15:00" },
  { day: "Sunday", hours: "Closed" },
];
