import React from 'react';
import { Clock, User, Phone, MoreVertical, Package, CheckCircle, AlertCircle } from 'lucide-react';
import { Order } from '../../types';

interface MobileOrderCardProps {
  order: Order;
  onStatusChange?: (orderId: string, status: string) => void;
}

export const MobileOrderCard: React.FC<MobileOrderCardProps> = ({ order, onStatusChange }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-amber-700 bg-amber-100';
      case 'confirmed': return 'text-blue-700 bg-blue-100';
      case 'preparing': return 'text-orange-700 bg-orange-100';
      case 'ready': return 'text-emerald-700 bg-emerald-100';
      case 'completed': return 'text-gray-700 bg-gray-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <AlertCircle size={14} />;
      case 'ready': return <CheckCircle size={14} />;
      default: return <Package size={14} />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getNextAction = () => {
    switch (order.status) {
      case 'pending': return { label: 'Confirm', action: 'confirmed', color: 'bg-blue-500' };
      case 'confirmed': return { label: 'Start Cooking', action: 'preparing', color: 'bg-orange-500' };
      case 'preparing': return { label: 'Mark Ready', action: 'ready', color: 'bg-green-500' };
      case 'ready': return { label: 'Complete', action: 'completed', color: 'bg-gray-500' };
      default: return null;
    }
  };

  const nextAction = getNextAction();

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Package size={18} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">
              #{order.id.slice(-6)}
            </h3>
            <p className="text-xs text-gray-500">
              {new Date(order.createdAt).toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
            {getStatusIcon(order.status)}
            <span className="ml-1 capitalize">{order.status}</span>
          </span>
          <button className="p-1">
            <MoreVertical size={16} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-gray-50 rounded-xl p-3 mb-3">
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <User size={12} className="text-gray-500" />
            <span className="text-gray-600 truncate">{order.customerName}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone size={12} className="text-gray-500" />
            <span className="text-gray-600">{order.customerPhone}</span>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-2 mb-3">
        {order.items.slice(0, 2).map((item, index) => (
          <div key={index} className="flex justify-between items-center text-sm">
            <span className="text-gray-700">
              {item.quantity}x {item.name}
            </span>
            <span className="font-medium text-gray-900">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
        {order.items.length > 2 && (
          <p className="text-xs text-gray-500 text-center">
            +{order.items.length - 2} items lainnya
          </p>
        )}
      </div>

      {/* Total & Action */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-500">Total</p>
          <p className="font-bold text-gray-900">
            {formatCurrency(order.total)}
          </p>
        </div>
        
        {nextAction && onStatusChange && (
          <button
            onClick={() => onStatusChange(order.id, nextAction.action)}
            className={`${nextAction.color} text-white px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity`}
          >
            {nextAction.label}
          </button>
        )}
      </div>

      {/* Payment Method */}
      <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
        <span>Payment: {order.paymentMethod.toUpperCase()}</span>
        <div className="flex items-center space-x-1">
          <Clock size={10} />
          <span>{new Date(order.createdAt).toLocaleDateString('id-ID')}</span>
        </div>
      </div>
    </div>
  );
};