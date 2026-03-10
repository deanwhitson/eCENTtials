'use client'

import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'

interface ProductCardProps {
  id: number
  name: string
  price: number
  image: string
  category: 'Cleaning' | 'Food' | 'Bathroom' | 'Kitchen'
  weight?: string
  size?: string
  stockQuantity: number
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
  weight,
  size,
  stockQuantity
}: ProductCardProps) {
  const addToCart = () => {
    console.log('Add to cart clicked')
  }

  return (
    <div className="group">
      <div className="bg-white border border-gray-100 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-gray-200">
        {/* Plain, unbranded product image */}
        <div className="aspect-square bg-gray-50 flex flex-col items-center justify-center relative p-8">
          <div className="w-20 h-20 bg-gray-200 rounded-lg mb-4 transition-transform duration-300 group-hover:scale-105"></div>
          <span className="text-xs text-gray-500 text-center font-light">
            Plain {category.toLowerCase()}
          </span>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm border border-gray-200 px-3 py-2 text-center rounded-md shadow-sm">
              <span className="text-xs text-gray-600 font-light">
                Unbranded to save you money
              </span>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {/* Category */}
            <span className="text-xs text-gray-500 uppercase tracking-wider font-light">
              {category}
            </span>
            
            {/* Product Name */}
            <h3 className="text-lg font-light text-gray-900 leading-tight group-hover:text-gray-700 transition-colors duration-200">
              {name}
            </h3>
            
            {/* Size/Weight */}
            {(weight || size) && (
              <p className="text-sm text-gray-500 font-light">
                {weight || size}
              </p>
            )}
            
            {/* Price and Add to Cart */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-xl font-light text-gray-900">
                ${price}
              </span>
              
              <button 
                onClick={addToCart}
                disabled={stockQuantity === 0}
                className="px-4 py-2 text-sm font-light text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {stockQuantity > 0 ? 'Add to cart' : 'Out of stock'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
