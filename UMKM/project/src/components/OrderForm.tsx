import React, { useState, useEffect } from 'react';
import { Clock, ShoppingCart, CreditCard, Smartphone, Banknote } from 'lucide-react';
import type { Order } from '../types';
import { mockCatalogItems } from '../utils/mockData';

interface OrderFormProps {
  onOrderSubmit: (order: Partial<Order>) => void;
}

export const OrderForm: React.FC<OrderFormProps> = ({ onOrderSubmit }) => {
  const [selectedItems, setSelectedItems] = useState<{[key: string]: number}>({});
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'transfer' | 'ewallet'>('cod');
  const [timeUntilCutoff, setTimeUntilCutoff] = useState(0);

  // Simulate cutoff countdown
  useEffect(() => {
    const cutoffTime = new Date();
    cutoffTime.setHours(14, 0, 0, 0); // 2 PM cutoff
    
    if (cutoffTime < new Date()) {
      cutoffTime.setDate(cutoffTime.getDate() + 1);
    }

    const interval = setInterval(() => {
      const now = new Date();
      const diff = cutoffTime.getTime() - now.getTime();
      setTimeUntilCutoff(Math.max(0, Math.floor(diff / 1000)));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const updateQuantity = (itemId: string, quantity: number) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: Math.max(0, quantity)
    }));
  };

  const calculateTotal = () => {
    let subtotal = 0;
    Object.entries(selectedItems).forEach(([itemId, quantity]) => {
      const item = mockCatalogItems.find(i => i.id === itemId);
      if (item && quantity > 0) {
        subtotal += item.price * quantity;
      }
    });
    const tax = Math.floor(subtotal * 0.1);
    return { subtotal, tax, total: subtotal + tax };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const orderItems = Object.entries(selectedItems)
      .filter(([, quantity]) => quantity > 0)
      .map(([itemId, quantity]) => {
        const item = mockCatalogItems.find(i => i.id === itemId)!;
        return {
          id: `item-${Date.now()}-${itemId}`,
          orderId: '',
          catalogItemId: itemId,
          name: item.name,
          price: item.price,
          quantity,
        };
      });

    if (orderItems.length === 0) {
      alert('Please select at least one item');
      return;
    }

    if (!customerName || !customerPhone) {
      alert('Please fill in customer details');
      return;
    }

    const { subtotal, tax, total } = calculateTotal();
    
    const order: Partial<Order> = {
      id: `order-${Date.now()}`,
      customerName,
      customerPhone,
      items: orderItems,
      subtotal,
      tax,
      total,
      paymentMethod,
      status: 'pending',
      createdAt: new Date(),
    };

    onOrderSubmit(order);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const { subtotal, tax, total } = calculateTotal();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Create Order</h2>
        <div className="flex items-center space-x-2 text-red-600">
          <Clock size={16} />
          <span className="font-mono text-sm">
            Cutoff: {formatTime(timeUntilCutoff)}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Customer Information */}
        <div className="space-y-4">
          <h3 className="font-medium text-gray-700">Customer Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Customer Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          <h3 className="font-medium text-gray-700">Menu Items</h3>
          <div className="space-y-3">
            {mockCatalogItems.map(item => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                    <p className="text-lg font-semibold text-green-600">
                      Rp {item.price.toLocaleString()}
                    </p>
                    {item.isPreOrder && (
                      <p className="text-xs text-orange-600">Pre-order ({item.leadTime} min)</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, (selectedItems[item.id] || 0) - 1)}
                      className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-medium">
                      {selectedItems[item.id] || 0}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, (selectedItems[item.id] || 0) + 1)}
                      className="w-8 h-8 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-4">
          <h3 className="font-medium text-gray-700">Payment Method</h3>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod('cod')}
              className={`p-3 rounded-lg border-2 transition-colors ${
                paymentMethod === 'cod' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Banknote size={24} className="mx-auto mb-2" />
              <div className="text-sm font-medium">Cash on Delivery</div>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('transfer')}
              className={`p-3 rounded-lg border-2 transition-colors ${
                paymentMethod === 'transfer' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <CreditCard size={24} className="mx-auto mb-2" />
              <div className="text-sm font-medium">Bank Transfer</div>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('ewallet')}
              className={`p-3 rounded-lg border-2 transition-colors ${
                paymentMethod === 'ewallet' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Smartphone size={24} className="mx-auto mb-2" />
              <div className="text-sm font-medium">E-Wallet</div>
            </button>
          </div>
        </div>

        {/* Order Summary */}
        {Object.values(selectedItems).some(q => q > 0) && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <h3 className="font-medium text-gray-700">Order Summary</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>Rp {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%):</span>
                <span>Rp {tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                <span>Total:</span>
                <span>Rp {total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={Object.values(selectedItems).every(q => q === 0) || timeUntilCutoff === 0}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
        >
          <ShoppingCart size={16} className="mr-2" />
          {timeUntilCutoff === 0 ? 'Cutoff Time Passed' : 'Place Order'}
        </button>
      </form>
    </div>
  );
};