'use client'

import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { Order } from '@/types'

interface OrderContextType {
  orders: Order[]
  createOrder: (orderData: any) => Order
  getUserOrders: (userId: string) => Order[]
  updateOrderStatus: (orderId: string, status: Order['orderStatus']) => void
}

const OrderContext = createContext<OrderContextType | undefined>(undefined)

// Mock order storage with sample orders
let orders: Order[] = [
  {
    id: 'ORD-1646822400000',
    userId: '1',
    orderDate: '2024-03-09T10:00:00.000Z',
    items: [
      {
        id: 1,
        name: 'Single Toilet Roll',
        price: 1.99,
        quantity: 2,
        size: '1 roll'
      },
      {
        id: 2,
        name: '250g Washing Powder',
        price: 4.99,
        quantity: 1,
        weight: '250g'
      }
    ],
    totalAmount: 8.97,
    deliveryAddress: {
      name: 'John Doe',
      address: '123 Main St, Apt 4B, New York, NY 10001',
      phone: '+1 (555) 123-4567'
    },
    orderStatus: 'Delivered',
    estimatedDelivery: '2024-03-12T10:00:00.000Z'
  },
  {
    id: 'ORD-1646736000000',
    userId: '1',
    orderDate: '2024-03-08T10:00:00.000Z',
    items: [
      {
        id: 3,
        name: 'Dishwashing Liquid 250ml',
        price: 3.49,
        quantity: 1,
        size: '250ml'
      },
      {
        id: 4,
        name: 'Instant Tomato Soup',
        price: 1.79,
        quantity: 3,
        weight: '100g each'
      }
    ],
    totalAmount: 8.86,
    deliveryAddress: {
      name: 'John Doe',
      address: '123 Main St, Apt 4B, New York, NY 10001',
      phone: '+1 (555) 123-4567'
    },
    orderStatus: 'Out for delivery',
    estimatedDelivery: '2024-03-11T10:00:00.000Z'
  }
]

function orderReducer(state: { orders: Order[] }, action: any) {
  switch (action.type) {
    case 'CREATE_ORDER':
      return {
        orders: [...state.orders, action.payload]
      }
    case 'UPDATE_STATUS':
      return {
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, orderStatus: action.payload.status }
            : order
        )
      }
    default:
      return state
  }
}

interface OrderProviderProps {
  children: ReactNode
}

export function OrderProvider({ children }: OrderProviderProps) {
  const [state, dispatch] = useReducer(orderReducer, { orders })

  const createOrder = (orderData: any): Order => {
    const order: Order = {
      id: `ORD-${Date.now()}`,
      userId: orderData.userId,
      orderDate: new Date().toISOString(),
      items: orderData.items,
      totalAmount: orderData.totalAmount || orderData.total,
      deliveryAddress: orderData.deliveryAddress || orderData.shippingAddress,
      orderStatus: 'Pending',
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
    }

    orders.push(order)
    dispatch({ type: 'CREATE_ORDER', payload: order })
    return order
  }

  const getUserOrders = (userId: string): Order[] => {
    return orders
      .filter(order => order.userId === userId)
      .sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
  }

  const updateOrderStatus = (orderId: string, status: Order['orderStatus']) => {
    const orderIndex = orders.findIndex(order => order.id === orderId)
    if (orderIndex !== -1) {
      orders[orderIndex].orderStatus = status
      dispatch({ 
        type: 'UPDATE_STATUS', 
        payload: { orderId, status } 
      })
    }
  }

  const value: OrderContextType = {
    orders: state.orders,
    createOrder,
    getUserOrders,
    updateOrderStatus
  }

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  )
}

export function useOrder() {
  const context = useContext(OrderContext)
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider')
  }
  return context
}
