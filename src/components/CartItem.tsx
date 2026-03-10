import type { CartItem as CartItemType } from '@/types'
import { useCart } from '@/contexts/CartContext'

interface CartItemProps {
  item: {
    id: number
    name: string
    price: number
    quantity: number
    weight?: string
    size?: string
    image: string
    category: string
  }
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart()

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(item.id)
    } else if (newQuantity > 0) {
      updateQuantity(item.id, newQuantity)
    }
  }

  return (
    <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
      <div className="flex items-start space-x-4">
        {/* Product Image */}
        <div className="w-20 h-20 bg-gray-50 rounded-lg flex-shrink-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-gray-200 rounded"></div>
        </div>
        
        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-light text-gray-900 leading-tight">
                {item.name}
              </h3>
              <p className="text-sm text-gray-500 font-light mt-1">
                {item.weight || item.size}
              </p>
              <p className="text-sm text-gray-500 font-light mt-1">
                {item.category}
              </p>
            </div>
            
            <button
              onClick={() => removeFromCart(item.id)}
              className="ml-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex items-center justify-between mt-4">
            {/* Quantity Selector */}
            <div className="flex items-center space-x-3">
              <span className="text-sm font-light text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => handleQuantityChange(item.quantity - 1)}
                  className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12H4" />
                  </svg>
                </button>
                <span className="px-3 py-2 text-sm font-light text-gray-900 min-w-[3rem] text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(item.quantity + 1)}
                  className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>
            
            {/* Price */}
            <div className="text-right">
              <p className="text-lg font-light text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <p className="text-sm text-gray-500 font-light">
                ${item.price.toFixed(2)} each
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
