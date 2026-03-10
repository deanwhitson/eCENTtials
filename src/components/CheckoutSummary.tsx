import { useCart } from '@/contexts/CartContext'

export default function CheckoutSummary() {
  const { cart } = useCart()

  return (
    <div className="bg-minimal-white border border-gray-200 p-6">
      <h2 className="text-xl font-medium text-minimal-black mb-6">
        Order Summary
      </h2>
      
      {/* Order Items */}
      <div className="space-y-4 mb-6">
        {cart.items.map((item) => (
          <div key={item.id} className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-sm font-medium text-minimal-black">
                {item.name}
              </h3>
              <p className="text-xs text-minimal-grey-medium">
                {item.weight || item.size} • Qty: {item.quantity}
              </p>
            </div>
            <span className="text-sm font-medium text-minimal-black">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      
      {/* Price Breakdown */}
      <div className="border-t border-gray-200 pt-4 space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-minimal-grey-medium">
            Subtotal ({cart.items.length} items)
          </span>
          <span className="text-sm font-medium text-minimal-black">
            ${cart.subtotal.toFixed(2)}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm text-minimal-grey-medium">
            Shipping
          </span>
          <span className="text-sm font-medium text-minimal-black">
            ${cart.shipping.toFixed(2)}
          </span>
        </div>
        
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between">
            <span className="text-lg font-medium text-minimal-black">
              Total
            </span>
            <span className="text-lg font-medium text-minimal-black">
              ${cart.total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
