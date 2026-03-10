import { Order } from '@/types'
import { formatPriceWithSymbol } from '@/lib/currency'

interface OrderHistoryProps {
  orders: Order[]
}

export default function OrderHistory({ orders }: OrderHistoryProps) {
  const getStatusColor = (status: Order['orderStatus']) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'Packed':
        return 'bg-blue-100 text-blue-800'
      case 'Out for delivery':
        return 'bg-orange-100 text-orange-800'
      case 'Delivered':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="bg-minimal-white border border-gray-200 p-8">
          <h3 className="text-lg font-medium text-minimal-black mb-2">
            No orders yet
          </h3>
          <p className="text-minimal-grey-medium mb-6">
            You haven't placed any orders with us yet.
          </p>
          <button 
            onClick={() => window.location.href = '/products'}
            className="btn-primary"
          >
            Start Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <div key={order.id} className="bg-minimal-white border border-gray-200 p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-medium text-minimal-black">
                Order {order.id}
              </h3>
              <p className="text-sm text-minimal-grey-medium">
                Placed on {formatDate(order.orderDate)}
              </p>
            </div>
            <div className="text-right">
              <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(order.orderStatus)}`}>
                {order.orderStatus}
              </span>
              <p className="text-lg font-medium text-minimal-black mt-2">
                {formatPriceWithSymbol(order.totalAmount)}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h4 className="text-sm font-medium text-minimal-black mb-3">
              Order Items
            </h4>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-minimal-black">
                      {item.name}
                    </p>
                    <p className="text-xs text-minimal-grey-medium">
                      {item.weight || item.size} • Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-minimal-black">
                    {formatPriceWithSymbol(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 mt-4">
            <h4 className="text-sm font-medium text-minimal-black mb-3">
              Delivery Address
            </h4>
            <div className="text-sm text-minimal-grey-medium">
              <p>{order.deliveryAddress.name}</p>
              <p>{order.deliveryAddress.address}</p>
              <p>{order.deliveryAddress.phone}</p>
            </div>
          </div>

          {order.orderStatus !== 'Delivered' && (
            <div className="border-t border-gray-200 pt-4 mt-4">
              <h4 className="text-sm font-medium text-minimal-black mb-3">
                Estimated Delivery
              </h4>
              <p className="text-sm text-minimal-grey-medium">
                {formatDate(order.estimatedDelivery)}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
