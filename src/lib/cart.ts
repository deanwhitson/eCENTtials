import { Cart, CartItem, Product } from '@/types/index';

const SHIPPING_COST = 89.99; // ZAR shipping cost

export function calculateCartTotals(items: CartItem[]): Omit<Cart, 'items'> {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = items.length > 0 ? SHIPPING_COST : 0;
  const total = subtotal + shipping;

  return { subtotal, shipping, total };
}

export function addToCart(cart: Cart, product: Product, quantity: number = 1): Cart {
  const existingItem = cart.items.find(item => item.id === product.id);
  
  let updatedItems: CartItem[];
  
  if (existingItem) {
    updatedItems = cart.items.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  } else {
    updatedItems = [...cart.items, { ...product, quantity }];
  }

  const totals = calculateCartTotals(updatedItems);
  
  return {
    items: updatedItems,
    ...totals
  };
}

export function removeFromCart(cart: Cart, productId: number): Cart {
  const updatedItems = cart.items.filter(item => item.id !== productId);
  const totals = calculateCartTotals(updatedItems);
  
  return {
    items: updatedItems,
    ...totals
  };
}

export function updateCartItemQuantity(cart: Cart, productId: number, quantity: number): Cart {
  if (quantity <= 0) {
    return removeFromCart(cart, productId);
  }

  const updatedItems = cart.items.map(item =>
    item.id === productId ? { ...item, quantity } : item
  );
  
  const totals = calculateCartTotals(updatedItems);
  
  return {
    items: updatedItems,
    ...totals
  };
}

export function clearCart(): Cart {
  return {
    items: [],
    subtotal: 0,
    shipping: 0,
    total: 0
  };
}

export function getCartItemCount(cart: Cart): number {
  return cart.items.reduce((count, item) => count + item.quantity, 0);
}
