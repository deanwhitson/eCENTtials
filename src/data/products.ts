import { Product } from '@/types';

export const products: Product[] = [
  // Bathroom Category
  {
    id: 1,
    name: "Single Toilet Roll",
    description: "Soft 2-ply toilet paper, single roll for everyday use",
    price: 35.99,
    size: "1 roll",
    category: "Bathroom",
    stockQuantity: 150,
    image: "/images/toilet-roll.svg",
    features: [
      "2-ply construction",
      "Soft and gentle",
      "Biodegradable",
      "200 sheets per roll"
    ],
    specifications: {
      "Material": "100% recycled paper",
      "Ply": "2-ply",
      "Sheets": "200",
      "Length": "30m"
    }
  },
  {
    id: 2,
    name: "Hand Soap Bar",
    description: "Gentle cleansing bar for hands, lightly scented",
    price: 44.99,
    weight: "100g",
    category: "Bathroom",
    stockQuantity: 89,
    image: "/images/hand-soap-bar.svg",
    features: [
      "Moisturizing formula",
      "Light fresh scent",
      "Long-lasting",
      "Suitable for all skin types"
    ],
    specifications: {
      "Weight": "100g",
      "Ingredients": "Glycerin, coconut oil",
      "Scent": "Light fresh",
      "pH": "Balanced"
    }
  },

  // Cleaning Category
  {
    id: 3,
    name: "250g Washing Powder",
    description: "Effective laundry detergent powder for machine washing",
    price: 89.99,
    weight: "250g",
    category: "Cleaning",
    stockQuantity: 67,
    image: "/images/washing-powder.svg",
    features: [
      "Effective stain removal",
      "Suitable for all temperatures",
      "Fresh clean scent",
      "Environmentally friendly"
    ],
    specifications: {
      "Weight": "250g",
      "Loads": "Approx. 25 washes",
      "Type": "Powder detergent",
      "Scent": "Fresh clean"
    }
  },
  {
    id: 4,
    name: "Dishwashing Liquid 250ml",
    description: "Concentrated dish soap for effective grease cutting",
    price: 62.99,
    size: "250ml",
    category: "Cleaning",
    stockQuantity: 124,
    image: "/images/dishwashing-liquid.svg",
    features: [
      "Concentrated formula",
      "Effective grease cutting",
      "Mild on hands",
      "Biodegradable"
    ],
    specifications: {
      "Volume": "250ml",
      "Formulation": "Concentrated",
      "Scent": "Lemon fresh",
      "pH": "Neutral"
    }
  },
  {
    id: 5,
    name: "All-Purpose Cleaner 500ml",
    description: "Multi-surface cleaning spray for household use",
    price: 53.99,
    size: "500ml",
    category: "Cleaning",
    stockQuantity: 98,
    image: "/images/all-purpose-cleaner.svg",
    features: [
      "Multi-surface use",
      "Effective cleaning power",
      "No harsh chemicals",
      "Fresh scent"
    ],
    specifications: {
      "Volume": "500ml",
      "Surface types": "Kitchen, bathroom, glass",
      "Formulation": "Plant-based",
      "Scent": "Fresh herbs"
    }
  },

  // Food Category
  {
    id: 6,
    name: "Instant Tomato Soup",
    description: "Quick and easy tomato soup mix, just add hot water",
    price: 32.99,
    weight: "100g",
    category: "Food",
    stockQuantity: 203,
    image: "/images/tomato-soup.svg",
    features: [
      "Ready in 3 minutes",
      "No artificial preservatives",
      "Rich tomato flavor",
      "Serves 2"
    ],
    specifications: {
      "Weight": "100g",
      "Servings": "2",
      "Preparation": "Add hot water",
      "Shelf life": "12 months"
    }
  },
  {
    id: 7,
    name: "500g Rice",
    description: "Premium long-grain white rice, perfect for everyday meals",
    price: 71.99,
    weight: "500g",
    category: "Food",
    stockQuantity: 156,
    image: "/images/rice.svg",
    features: [
      "Long-grain variety",
      "Consistent quality",
      "Easy to cook",
      "Versatile ingredient"
    ],
    specifications: {
      "Weight": "500g",
      "Type": "Long-grain white rice",
      "Cooking time": "15-18 minutes",
      "Origin": "Multiple origins"
    }
  },
  {
    id: 8,
    name: "500g Sugar",
    description: "Pure white granulated sugar for baking and sweetening",
    price: 41.99,
    weight: "500g",
    category: "Food",
    stockQuantity: 178,
    image: "/images/sugar.svg",
    features: [
      "Fine granules",
      "Consistent quality",
      "Perfect for baking",
      "Dissolves easily"
    ],
    specifications: {
      "Weight": "500g",
      "Type": "White granulated sugar",
      "Crystal size": "Fine",
      "Purity": "99.9%"
    }
  },
  {
    id: 9,
    name: "5KG Maize Meal",
    description: "Premium quality maize meal perfect for traditional South African dishes",
    price: 45.00,
    weight: "5kg",
    category: "Food",
    stockQuantity: 120,
    image: "/images/maize-meal.svg",
    features: [
      "Fine texture",
      "Consistent quality",
      "Traditional staple",
      "Versatile cooking"
    ],
    specifications: {
      "Weight": "5kg",
      "Type": "White maize meal",
      "Texture": "Fine to medium",
      "Origin": "South Africa"
    }
  },
  {
    id: 10,
    name: "Pasta 500g",
    description: "Classic spaghetti pasta made from durum wheat",
    price: 35.99,
    weight: "500g",
    category: "Food",
    stockQuantity: 134,
    image: "/images/pasta.svg",
    features: [
      "Durum wheat",
      "Al dente texture",
      "Traditional shape",
      "12-minute cooking time"
    ],
    specifications: {
      "Weight": "500g",
      "Type": "Spaghetti",
      "Cooking time": "12 minutes",
      "Ingredients": "Durum wheat semolina"
    }
  },

  // Kitchen Category
  {
    id: 11,
    name: "Paper Towels 2-pack",
    description: "Absorbent paper towels for kitchen cleaning and spills",
    price: 71.99,
    size: "2 rolls",
    category: "Kitchen",
    stockQuantity: 87,
    image: "/images/paper-towels.svg",
    features: [
      "Highly absorbent",
      "2-ply strength",
      "Tear-resistant",
      "Multipurpose use"
    ],
    specifications: {
      "Quantity": "2 rolls",
      "Ply": "2-ply",
      "Sheets per roll": "50",
      "Size": "22cm x 22cm sheets"
    }
  },
  {
    id: 12,
    name: "Kitchen Sponges 3-pack",
    description: "Durable cleaning sponges for dishes and surfaces",
    price: 44.99,
    size: "3 pieces",
    category: "Kitchen",
    stockQuantity: 112,
    image: "/images/kitchen-sponges.svg",
    features: [
      "Dual-sided design",
      "Scrubbing power",
      "Gentle on surfaces",
      "Long-lasting"
    ],
    specifications: {
      "Quantity": "3 sponges",
      "Size": "10cm x 7cm",
      "Material": "Cellulose + scouring pad",
      "Colors": "Assorted"
    }
  },
  {
    id: 13,
    name: "Trash Bags 10-pack",
    description: "Medium-sized trash bags for kitchen waste",
    price: 77.99,
    size: "10 bags",
    category: "Kitchen",
    stockQuantity: 76,
    image: "/images/trash-bags.svg",
    features: [
      "Strong and durable",
      "Leak-resistant",
      "Drawstring closure",
      "30L capacity"
    ],
    specifications: {
      "Quantity": "10 bags",
      "Capacity": "30 liters",
      "Thickness": "20 micron",
      "Closure": "Drawstring"
    }
  },
  {
    id: 14,
    name: "Aluminum Foil 10m",
    description: "Standard aluminum foil for food storage and cooking",
    price: 50.99,
    size: "10m roll",
    category: "Kitchen",
    stockQuantity: 94,
    image: "/images/aluminum-foil.svg",
    features: [
      "Food-safe",
      "Heat resistant",
      "Easy tear",
      "Multiple uses"
    ],
    specifications: {
      "Length": "10 meters",
      "Width": "30cm",
      "Thickness": "12 micron",
      "Heat resistance": "Up to 220°C"
    }
  },
  {
    id: 15,
    name: "Food Storage Containers 3-pack",
    description: "Reusable plastic containers for food storage",
    price: 107.99,
    size: "3 containers",
    category: "Kitchen",
    stockQuantity: 58,
    image: "/images/storage-containers.svg",
    features: [
      "Airtight seal",
      "Microwave safe",
      "Dishwasher safe",
      "Stackable design"
    ],
    specifications: {
      "Quantity": "3 containers",
      "Sizes": "500ml, 1L, 1.5L",
      "Material": "BPA-free plastic",
      "Temperature range": "-20°C to 120°C"
    }
  }
];

export function getProductById(id: number): Product | undefined {
  return products.find(product => product.id === id);
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter(product => product.category === category);
}

export function getFeaturedProducts(count: number = 6): Product[] {
  return products.slice(0, count);
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
}
