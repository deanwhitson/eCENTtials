import { useCart } from '@/contexts/CartContext'
import { formatPriceWithSymbol } from '@/lib/currency'

export default function OrderSummary() {
  const { cart } = useCart()

  return (
    <div className="bg-white border border-gray-100 rounded-lg p-8 shadow-sm">
      <h2 className="text-2xl font-light text-gray-900 mb-8">
        Order Summary
      </h2>
      
      {/* Order Items */}
      <div className="space-y-4 mb-8">
        {cart.items.map((item) => (
          <div key={item.id} className="flex justify-between items-start py-3 border-b border-gray-50 last:border-0">
            <div className="flex-1">
              <h3 className="text-sm font-light text-gray-900 leading-tight">
                {item.name}
              </h3>
              <p className="text-xs text-gray-500 font-light mt-1">
                {item.weight || item.size} • Qty: {item.quantity}
              </p>
            </div>
            <span className="text-sm font-light text-gray-900">
              {formatPriceWithSymbol(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>
      
      {/* Price Breakdown */}
      <div className="border-t border-gray-200 pt-6 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-light text-gray-600">
            Subtotal ({cart.items.length} items)
          </span>
          <span className="text-sm font-light text-gray-900">
            {formatPriceWithSymbol(cart.subtotal)}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-light text-gray-600">
            Shipping
          </span>
          <span className="text-sm font-light text-gray-900">
            {formatPriceWithSymbol(cart.shipping)}
          </span>
        </div>
        
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-light text-gray-900">
              Total
            </span>
            <span className="text-lg font-light text-gray-900">
              {formatPriceWithSymbol(cart.total)}
            </span>
          </div>
        </div>
      </div>
      
      <button className="w-full btn-primary mt-6 py-3 text-lg">
        Checkout
      </button>
      
      <div className="mt-4 text-center">
        <button className="text-sm text-minimal-grey-medium hover:text-minimal-black transition-colors">
          Continue Shopping
        </button>
      </div>
    </div>
  )
}
