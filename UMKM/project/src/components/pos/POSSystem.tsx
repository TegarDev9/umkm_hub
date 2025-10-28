import React, { useState } from 'react';
import { ShoppingCart, Calculator, CreditCard, Printer, User, Package, Clock } from 'lucide-react';
import { ThermalPrinterManager } from '../printer/ThermalPrinterManager';
import { type ReceiptData } from '../../services/ThermalPrinter';
import { mockCatalogItems } from '../../utils/mockData';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
}

export const POSSystem: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'digital'>('cash');
  const [cashReceived, setCashReceived] = useState<number>(0);
  const [showThermalPrinter, setShowThermalPrinter] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentReceipt, setCurrentReceipt] = useState<ReceiptData | null>(null);
  const [discount, setDiscount] = useState(0);

  const addToCart = (item: any) => {
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCartItems(prev => prev.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1, total: (cartItem.quantity + 1) * cartItem.price }
          : cartItem
      ));
    } else {
      setCartItems(prev => [...prev, {
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
        total: item.price
      }]);
    }
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCartItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, quantity, total: quantity * item.price }
        : item
    ));
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateTax = () => {
    return Math.floor(calculateSubtotal() * 0.1);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() - discount;
  };

  const calculateChange = () => {
    if (paymentMethod !== 'cash') return 0;
    return Math.max(0, cashReceived - calculateTotal());
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Cart is empty!');
      return;
    }

    if (!customerName || !customerPhone) {
      alert('Please enter customer information');
      return;
    }

    if (paymentMethod === 'cash' && cashReceived < calculateTotal()) {
      alert('Insufficient cash received');
      return;
    }

    // Generate receipt data
    const receiptData: ReceiptData = {
      businessName: 'UMKM Hub Store',
      businessAddress: 'Jl. Merdeka No. 123, Jakarta Pusat',
      businessPhone: '021-1234567',
      orderId: `POS-${Date.now().toString().slice(-6)}`,
      customerName,
      customerPhone,
      items: cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.total
      })),
      subtotal: calculateSubtotal(),
      tax: calculateTax(),
      discount: discount > 0 ? discount : undefined,
      total: calculateTotal(),
      paymentMethod,
      cashReceived: paymentMethod === 'cash' ? cashReceived : undefined,
      change: paymentMethod === 'cash' ? calculateChange() : undefined,
      timestamp: new Date(),
      cashierName: 'Kasir 1',
      qrCodeData: `RECEIPT-${Date.now()}-${customerPhone}`
    };

    setCurrentReceipt(receiptData);
    setShowThermalPrinter(true);
    
    // Clear cart after successful checkout
    setCartItems([]);
    setCustomerName('');
    setCustomerPhone('');
    setCashReceived(0);
    setDiscount(0);
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (showReceipt && currentReceipt) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Receipt</h2>
          <button
            onClick={() => setShowReceipt(false)}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl transition-colors"
          >
            Back to POS
          </button>
        </div>
        
        <ThermalPrinterManager
          receiptData={currentReceipt}
          onPrintComplete={(success) => {
            if (success) {
              alert('Receipt printed successfully! ✅');
            } else {
              alert('Print failed. Please try again. ❌');
            }
          }}
        />
      </div>
    );
  }

  // Show thermal printer manager
  if (showThermalPrinter && currentReceipt) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Print Receipt</h2>
          <button
            onClick={() => setShowThermalPrinter(false)}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl transition-colors"
          >
            Back to POS
          </button>
        </div>
        
        <ThermalPrinterManager
          receiptData={currentReceipt}
          onPrintComplete={(success) => {
            if (success) {
              alert('Receipt printed successfully! ✅');
              setShowThermalPrinter(false);
            } else {
              alert('Print failed. Please check printer connection. ❌');
            }
          }}
        />
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Point of Sale</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Clock size={16} />
          <span>{new Date().toLocaleString('id-ID')}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Catalog */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {mockCatalogItems.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-green-600">
                    {formatCurrency(item.price)}
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart & Checkout */}
        <div className="space-y-6">
          {/* Customer Info */}
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <User size={20} className="mr-2" />
              Customer
            </h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Customer Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Cart */}
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <ShoppingCart size={20} className="mr-2" />
              Cart ({cartItems.length} items)
            </h3>
            
            {cartItems.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Package size={48} className="mx-auto mb-2 opacity-50" />
                <p>Cart is empty</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
                      <p className="text-xs text-gray-600">{formatCurrency(item.price)} each</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 bg-gray-200 hover:bg-gray-300 rounded text-xs flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs flex items-center justify-center"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded text-xs flex items-center justify-center ml-2"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payment */}
          {cartItems.length > 0 && (
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Calculator size={20} className="mr-2" />
                Payment
              </h3>
              
              <div className="space-y-4">
                {/* Discount */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Discount
                  </label>
                  <input
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setPaymentMethod('cash')}
                      className={`p-2 text-xs rounded-lg border-2 transition-colors ${
                        paymentMethod === 'cash' 
                          ? 'border-blue-500 bg-blue-50 text-blue-700' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      Cash
                    </button>
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`p-2 text-xs rounded-lg border-2 transition-colors ${
                        paymentMethod === 'card' 
                          ? 'border-blue-500 bg-blue-50 text-blue-700' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      Card
                    </button>
                    <button
                      onClick={() => setPaymentMethod('digital')}
                      className={`p-2 text-xs rounded-lg border-2 transition-colors ${
                        paymentMethod === 'digital' 
                          ? 'border-blue-500 bg-blue-50 text-blue-700' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      Digital
                    </button>
                  </div>
                </div>

                {/* Cash Received */}
                {paymentMethod === 'cash' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cash Received
                    </label>
                    <input
                      type="number"
                      value={cashReceived || ''}
                      onChange={(e) => setCashReceived(parseInt(e.target.value) || 0)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                )}

                {/* Totals */}
                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>{formatCurrency(calculateSubtotal())}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax (10%):</span>
                    <span>{formatCurrency(calculateTax())}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount:</span>
                      <span>-{formatCurrency(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total:</span>
                    <span>{formatCurrency(calculateTotal())}</span>
                  </div>
                  {paymentMethod === 'cash' && cashReceived > 0 && (
                    <div className="flex justify-between text-sm text-blue-600">
                      <span>Change:</span>
                      <span>{formatCurrency(calculateChange())}</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <Printer size={20} className="mr-2" />
                  Checkout & Print
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};