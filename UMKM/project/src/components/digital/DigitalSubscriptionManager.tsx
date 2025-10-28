import React, { useState, useEffect } from 'react';
import { 
  Crown, 
  Calendar, 
  CreditCard, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  Pause,
  Play,
  RotateCcw
} from 'lucide-react';
import type { DigitalSubscription, DigitalProduct } from '../../types/digitalProducts';
import DigitalProductService from '../../services/DigitalProductService';

interface DigitalSubscriptionManagerProps {
  userId: string;
}

export const DigitalSubscriptionManager: React.FC<DigitalSubscriptionManagerProps> = ({ userId }) => {
  const [subscriptions, setSubscriptions] = useState<DigitalSubscription[]>([]);
  const [products, setProducts] = useState<{[key: string]: DigitalProduct}>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscriptions();
  }, [userId]);

  const loadSubscriptions = async () => {
    try {
      const subsData = await DigitalProductService.getUserSubscriptions(userId);
      setSubscriptions(subsData);

      // Load product details for each subscription
      const productPromises = subsData.map(sub => 
        DigitalProductService.getProduct(sub.productId)
      );
      const productsData = await Promise.all(productPromises);
      
      const productMap: {[key: string]: DigitalProduct} = {};
      productsData.forEach(product => {
        if (product) productMap[product.id] = product;
      });
      setProducts(productMap);
    } catch (error) {
      console.error('Error loading subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async (subscriptionId: string) => {
    if (!confirm('Are you sure you want to cancel this subscription?')) return;

    try {
      const success = await DigitalProductService.cancelSubscription(subscriptionId);
      if (success) {
        setSubscriptions(prev => 
          prev.map(sub => 
            sub.id === subscriptionId 
              ? { ...sub, cancelAtPeriodEnd: true, status: 'cancelled' }
              : sub
          )
        );
        alert('Subscription cancelled successfully');
      } else {
        alert('Failed to cancel subscription');
      }
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      alert('Error cancelling subscription');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle size={20} className="text-green-600" />;
      case 'trial': return <Clock size={20} className="text-blue-600" />;
      case 'cancelled': return <XCircle size={20} className="text-red-600" />;
      case 'expired': return <AlertTriangle size={20} className="text-orange-600" />;
      default: return <Pause size={20} className="text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-700 bg-green-100 border-green-200';
      case 'trial': return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'cancelled': return 'text-red-700 bg-red-100 border-red-200';
      case 'expired': return 'text-orange-700 bg-orange-100 border-orange-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const getDaysUntilRenewal = (endDate: Date) => {
    const now = new Date();
    const diffTime = endDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2].map(i => (
          <div key={i} className="bg-gray-200 animate-pulse h-48 rounded-2xl"></div>
        ))}
      </div>
    );
  }

  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
        <Crown size={64} className="mx-auto text-gray-400 mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Active Subscriptions</h3>
        <p className="text-gray-600 mb-6">Subscribe to premium features to boost your business</p>
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
          Browse Premium Plans
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">My Subscriptions</h2>
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
          Browse More Plans
        </button>
      </div>

      <div className="space-y-4">
        {subscriptions.map(subscription => {
          const product = products[subscription.productId];
          const daysLeft = getDaysUntilRenewal(subscription.currentPeriodEnd);
          
          if (!product) return null;

          return (
            <div key={subscription.id} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                    <Crown size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <p className="text-gray-600">{product.shortDescription}</p>
                  </div>
                </div>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(subscription.status)}`}>
                  {getStatusIcon(subscription.status)}
                  <span className="ml-2 capitalize">{subscription.status}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar size={16} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">Current Period</span>
                  </div>
                  <p className="text-sm text-gray-900">
                    {formatDate(subscription.currentPeriodStart)} - {formatDate(subscription.currentPeriodEnd)}
                  </p>
                  {daysLeft > 0 && (
                    <p className="text-xs text-blue-600 mt-1">
                      {daysLeft} days remaining
                    </p>
                  )}
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <CreditCard size={16} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">Payment</span>
                  </div>
                  <p className="text-sm text-gray-900 capitalize">
                    {subscription.paymentMethod}
                  </p>
                  {subscription.nextPaymentDate && (
                    <p className="text-xs text-gray-600 mt-1">
                      Next: {formatDate(subscription.nextPaymentDate)}
                    </p>
                  )}
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <RotateCcw size={16} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">Total Paid</span>
                  </div>
                  <p className="text-sm text-gray-900">
                    {formatCurrency(subscription.totalPaid)}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    Since {formatDate(subscription.createdAt)}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Included Features:</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {product.features.slice(0, 8).map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-4">
                  {subscription.status === 'trial' && (
                    <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      🎉 Trial Active - Upgrade to continue
                    </div>
                  )}
                  {subscription.cancelAtPeriodEnd && (
                    <div className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                      ⚠️ Will cancel at period end
                    </div>
                  )}
                  {subscription.autoRenew && subscription.status === 'active' && (
                    <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      ✅ Auto-renewal enabled
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-3">
                  <button className="text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
                    <Settings size={16} />
                    <span>Manage</span>
                  </button>
                  
                  {subscription.status === 'active' && !subscription.cancelAtPeriodEnd && (
                    <button
                      onClick={() => handleCancelSubscription(subscription.id)}
                      className="text-red-600 hover:text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors font-medium"
                    >
                      Cancel Subscription
                    </button>
                  )}
                  
                  {subscription.status === 'trial' && (
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                      Upgrade Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Billing Summary */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💰 Billing Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {formatCurrency(subscriptions.reduce((sum, sub) => sum + sub.totalPaid, 0))}
            </div>
            <div className="text-sm text-gray-600">Total Spent</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {subscriptions.filter(sub => sub.status === 'active').length}
            </div>
            <div className="text-sm text-gray-600">Active Subscriptions</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(subscriptions
                .filter(sub => sub.status === 'active' && sub.nextPaymentDate)
                .reduce((sum, sub) => {
                  const product = products[sub.productId];
                  return sum + (product?.price || 0);
                }, 0)
              )}
            </div>
            <div className="text-sm text-gray-600">Next Month</div>
          </div>
        </div>
      </div>
    </div>
  );
};