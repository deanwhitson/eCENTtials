'use client'

import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import type { Cart, CartItem, Product } from '@/types/index'
import { addToCart as addToCartUtil, removeFromCart, updateCartItemQuantity, clearCart } from '@/lib/cart'

interface CartContextType {
  cart: Cart
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCartItems: () => void
  getCartItemCount: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const initialCart: Cart = {
  items: [],
  subtotal: 0,
  shipping: 0,
  total: 0
}

function cartReducer(state: Cart, action: any): Cart {
  switch (action.type) {
    case 'ADD_TO_CART':
      return addToCartUtil(state, action.payload.product, action.payload.quantity)
    case 'REMOVE_FROM_CART':
      return removeFromCart(state, action.payload.productId)
    case 'UPDATE_QUANTITY':
      return updateCartItemQuantity(state, action.payload.productId, action.payload.quantity)
    case 'CLEAR_CART':
      return clearCart()
    default:
      return state
  }
}

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart)

  const addToCart = (product: Product, quantity: number = 1) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: { product, quantity }
    })
  }

  const removeFromCart = (productId: number) => {
    dispatch({
      type: 'REMOVE_FROM_CART',
      payload: { productId }
    })
  }

  const updateQuantity = (productId: number, quantity: number) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { productId, quantity }
    })
  }

  const clearCartItems = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const getCartItemCount = () => {
    return cart.items.reduce((count, item) => count + item.quantity, 0)
  }

  const value: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCartItems,
    getCartItemCount
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
