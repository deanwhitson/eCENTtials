export interface Order {
  id: string
  userId: string
  items: {
    id: number
    name: string
    price: number
    quantity: number
    weight?: string
    size?: string
  }[]
  shippingAddress: {
    name: string
    address: string
    phone: string
  }
  paymentMethod: string
  subtotal: number
  shipping: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  orderDate: string
  estimatedDelivery: string
}

export interface CheckoutFormData {
  deliveryName: string
  address: string
  phone: string
  paymentMethod: string
}
