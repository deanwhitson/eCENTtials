import { Product } from '@/types';

export const products: Product[] = [
  // Bathroom Category
  {
    id: 1,
    name: "Single Toilet Roll",
    description: "Soft 2-ply toilet paper, single roll for everyday use",
    price: 1.99,
    size: "1 roll",
    category: "Bathroom",
    stockQuantity: 150,
    image: "/images/toilet-roll.jpg",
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
    price: 2.49,
    weight: "100g",
    category: "Bathroom",
    stockQuantity: 89,
    image: "/images/hand-soap-bar.jpg",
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
    price: 4.99,
    weight: "250g",
    category: "Cleaning",
    stockQuantity: 67,
    image: "/images/washing-powder.jpg",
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
    price: 3.49,
    size: "250ml",
    category: "Cleaning",
    stockQuantity: 124,
    image: "/images/dishwashing-liquid.jpg",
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
    price: 2.99,
    size: "500ml",
    category: "Cleaning",
    stockQuantity: 98,
    image: "/images/all-purpose-cleaner.jpg",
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
    price: 1.79,
    weight: "100g",
    category: "Food",
    stockQuantity: 203,
    image: "/images/tomato-soup.jpg",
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
    price: 3.99,
    weight: "500g",
    category: "Food",
    stockQuantity: 156,
    image: "/images/rice.jpg",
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
    price: 2.29,
    weight: "500g",
    category: "Food",
    stockQuantity: 178,
    image: "/images/sugar.jpg",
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
    name: "Pasta 500g",
    description: "Classic spaghetti pasta made from durum wheat",
    price: 1.99,
    weight: "500g",
    category: "Food",
    stockQuantity: 134,
    image: "/images/pasta.jpg",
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
    id: 10,
    name: "Paper Towels 2-pack",
    description: "Absorbent paper towels for kitchen cleaning and spills",
    price: 3.99,
    size: "2 rolls",
    category: "Kitchen",
    stockQuantity: 87,
    image: "/images/paper-towels.jpg",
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
    id: 11,
    name: "Kitchen Sponges 3-pack",
    description: "Durable cleaning sponges for dishes and surfaces",
    price: 2.49,
    size: "3 pieces",
    category: "Kitchen",
    stockQuantity: 112,
    image: "/images/kitchen-sponges.jpg",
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
    id: 12,
    name: "Trash Bags 10-pack",
    description: "Medium-sized trash bags for kitchen waste",
    price: 4.29,
    size: "10 bags",
    category: "Kitchen",
    stockQuantity: 76,
    image: "/images/trash-bags.jpg",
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
    id: 13,
    name: "Aluminum Foil 10m",
    description: "Standard aluminum foil for food storage and cooking",
    price: 2.79,
    size: "10m roll",
    category: "Kitchen",
    stockQuantity: 94,
    image: "/images/aluminum-foil.jpg",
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
    id: 14,
    name: "Food Storage Containers 3-pack",
    description: "Reusable plastic containers for food storage",
    price: 5.99,
    size: "3 containers",
    category: "Kitchen",
    stockQuantity: 58,
    image: "/images/storage-containers.jpg",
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
