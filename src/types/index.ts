export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  weight?: string;
  size?: string;
  category: 'Cleaning' | 'Food' | 'Bathroom' | 'Kitchen';
  stockQuantity: number;
  image: string;
  features?: string[];
  specifications?: Record<string, string>;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  weight?: string;
  size?: string;
  image: string;
  category: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  weight?: string;
  size?: string;
}

export interface Order {
  id: string;
  userId: string;
  orderDate: string;
  items: OrderItem[];
  totalAmount: number;
  deliveryAddress: {
    name: string;
    address: string;
    phone: string;
  };
  orderStatus: 'Pending' | 'Packed' | 'Out for delivery' | 'Delivered';
  estimatedDelivery: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
