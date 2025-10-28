import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Download, 
  Crown, 
  Zap, 
  Star, 
  Clock, 
  Users, 
  ChevronRight,
  Shield,
  Infinity,
  TrendingUp,
  BookOpen,
  Settings,
  Award
} from 'lucide-react';
import type { DigitalProduct } from '../../types/digitalProducts';
import DigitalProductService from '../../services/DigitalProductService';

export const DigitalMarketplace: React.FC = () => {
  const [products, setProducts] = useState<DigitalProduct[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const productsData = await DigitalProductService.getProducts();
      setProducts(productsData);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: 'All Products', icon: Crown },
    { id: 'subscription', name: 'Premium Plans', icon: Crown },
    { id: 'course', name: 'Courses', icon: BookOpen },
    { id: 'software', name: 'Software', icon: Settings },
    { id: 'template', name: 'Templates', icon: Award }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handlePurchase = async (product: DigitalProduct) => {
    console.log('🛒 Purchasing product:', product.name);
    // This will integrate with the payment system
    alert(`Purchasing ${product.name} for ${formatPrice(product.price)}`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'subscription': return Crown;
      case 'course': return BookOpen;
      case 'software': return Settings;
      case 'template': return Award;
      default: return Crown;
    }
  };

  const getProductIcon = (type: string) => {
    switch (type) {
      case 'subscription': return <Infinity size={20} className="text-purple-600" />;
      case 'one-time': return <Download size={20} className="text-blue-600" />;
      case 'license': return <Shield size={20} className="text-green-600" />;
      default: return <Crown size={20} className="text-gold-600" />;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-gray-200 h-80 rounded-2xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-700 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Crown size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">Digital Marketplace</h1>
            <p className="text-lg opacity-90">Premium tools & courses untuk UMKM modern</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <TrendingUp size={24} />
              <div>
                <div className="text-2xl font-bold">50+</div>
                <div className="text-sm opacity-90">Digital Products</div>
              </div>
            </div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <Users size={24} />
              <div>
                <div className="text-2xl font-bold">1,200+</div>
                <div className="text-sm opacity-90">Happy Customers</div>
              </div>
            </div>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <Star size={24} />
              <div>
                <div className="text-2xl font-bold">4.8</div>
                <div className="text-sm opacity-90">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3">
        {categories.map(category => {
          const Icon = category.icon;
          const isActive = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all ${
                isActive
                  ? 'bg-purple-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <Icon size={18} />
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => {
          const Icon = getCategoryIcon(product.category);
          
          return (
            <div key={product.id} className="bg-white rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden group">
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.type === 'subscription' 
                      ? 'bg-purple-100 text-purple-800'
                      : product.type === 'course'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {product.type === 'subscription' ? '🔔 Subscription' : 
                     product.type === 'course' ? '📚 Course' : 
                     '⚡ License'}
                  </span>
                </div>
                {product.trialDays && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      {product.trialDays} Days Free
                    </span>
                  </div>
                )}
              </div>

              {/* Product Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Icon size={20} className="text-purple-600" />
                    <span className="text-sm text-gray-500 capitalize">{product.category}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star size={16} className="text-yellow-500 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                    <span className="text-xs text-gray-500">({product.reviewCount})</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {product.shortDescription}
                </p>

                {/* Key Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {product.features.slice(0, 3).map((feature, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                        ✨ {feature}
                      </span>
                    ))}
                    {product.features.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{product.features.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </div>
                    {product.billingPeriod && (
                      <div className="text-sm text-gray-500">
                        per {product.billingPeriod}
                      </div>
                    )}
                  </div>
                  {getProductIcon(product.type)}
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <button
                    onClick={() => handlePurchase(product)}
                    className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                      product.type === 'subscription'
                        ? 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white'
                        : product.type === 'course'
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
                        : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white'
                    }`}
                  >
                    {product.trialDays ? (
                      <div className="flex items-center justify-center space-x-2">
                        <Play size={16} />
                        <span>Start {product.trialDays}-Day Trial</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2">
                        {product.type === 'subscription' ? <Crown size={16} /> :
                         product.type === 'course' ? <BookOpen size={16} /> :
                         <Download size={16} />}
                        <span>
                          {product.type === 'subscription' ? 'Subscribe Now' :
                           product.type === 'course' ? 'Enroll Now' :
                           'Purchase License'}
                        </span>
                      </div>
                    )}
                  </button>

                  <button className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors flex items-center justify-center space-x-2">
                    <span>Learn More</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Benefits Section */}
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Why Choose Our Digital Products?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap size={32} className="text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Instant Delivery</h3>
            <p className="text-sm text-gray-600">Get immediate access after purchase</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Secure Purchase</h3>
            <p className="text-sm text-gray-600">Protected by Xendit payment gateway</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Clock size={32} className="text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">24/7 Access</h3>
            <p className="text-sm text-gray-600">Access your purchases anytime</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users size={32} className="text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Expert Support</h3>
            <p className="text-sm text-gray-600">Get help from UMKM experts</p>
          </div>
        </div>
      </div>
    </div>
  );
};