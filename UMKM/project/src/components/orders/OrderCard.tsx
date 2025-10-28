import React from 'react';
import { Clock, User, MapPin, Phone, MoreHorizontal, CreditCard, Package } from 'lucide-react';
import { Order } from '../../types';

interface OrderCardProps {
  order: Order;
  onStatusChange?: (orderId: string, status: string) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onStatusChange }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-amber-700 bg-amber-100 border-amber-200';
      case 'confirmed': return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'preparing': return 'text-orange-700 bg-orange-100 border-orange-200';
      case 'ready': return 'text-emerald-700 bg-emerald-100 border-emerald-200';
      case 'completed': return 'text-gray-700 bg-gray-100 border-gray-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'cod': return '💵';
      case 'transfer': return '🏦';
      case 'ewallet': return '📱';
      default: return '💳';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-sm">
            <Package className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Order #{order.id.slice(-6)}</h3>
            <p className="text-sm text-gray-500">{order.customerName}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
            {order.status}
          </span>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <User className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Customer:</span>
            <span className="font-medium text-gray-900">{order.customerName}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Phone:</span>
            <span className="font-medium text-gray-900">{order.customerPhone}</span>
          </div>
          <div className="flex items-center space-x-2">
            <CreditCard className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Payment:</span>
            <span className="font-medium text-gray-900">
              {getPaymentMethodIcon(order.paymentMethod)} {order.paymentMethod.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Order Items:</h4>
        <div className="space-y-2">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between items-center p-3 bg-white border border-gray-100 rounded-lg">
              <div className="flex-1">
                <span className="font-medium text-gray-900">{item.quantity}x {item.name}</span>
                {item.notes && (
                  <p className="text-xs text-gray-500 mt-1">Note: {item.notes}</p>
                )}
              </div>
              <span className="font-semibold text-gray-900">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Order Timeline */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600 p-3 bg-blue-50 rounded-xl border border-blue-100">
          <Clock className="w-4 h-4 text-blue-600" />
          <span>Ordered: {new Date(order.createdAt).toLocaleString('id-ID', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</span>
        </div>
      </div>

      {/* Total & Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <p className="text-sm text-gray-600">Total Amount</p>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(order.total)}</p>
        </div>
        
        {onStatusChange && order.status !== 'completed' && (
          <div className="flex space-x-2">
            {order.status === 'pending' && (
              <button
                onClick={() => onStatusChange(order.id, 'confirmed')}
                className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
              >
                Confirm Order
              </button>
            )}
            {order.status === 'confirmed' && (
              <button
                onClick={() => onStatusChange(order.id, 'preparing')}
                className="px-4 py-2 text-sm font-medium bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors shadow-sm"
              >
                Start Preparing
              </button>
            )}
            {order.status === 'preparing' && (
              <button
                onClick={() => onStatusChange(order.id, 'ready')}
                className="px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Mark Ready
              </button>
            )}
            {order.status === 'ready' && (
              <button
                onClick={() => onStatusChange(order.id, 'completed')}
                className="px-4 py-2 text-sm font-medium bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-colors shadow-sm"
              >
                Complete Order
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};