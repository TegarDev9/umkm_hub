import React, { useState } from 'react';
import { TrendingUp, Users, DollarSign, ShoppingBag, AlertTriangle, Lightbulb, Target, Zap } from 'lucide-react';

interface UMKMGap {
  category: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  impact: string;
  solution: string;
  icon: React.ComponentType<any>;
}

interface UMKMRecommendation {
  title: string;
  description: string;
  features: string[];
  benefit: string;
  urgency: 'urgent' | 'important' | 'nice-to-have';
}

export const UMKMAnalysis: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'gaps' | 'recommendations'>('gaps');

  const identifiedGaps: UMKMGap[] = [
    {
      category: 'Financial Management',
      title: 'Advanced Financial Analytics & Forecasting',
      description: 'Kebanyakan UMKM kesulitan dengan cash flow management dan perencanaan keuangan jangka panjang',
      priority: 'high',
      impact: 'Dapat meningkatkan profitabilitas hingga 35% dan mengurangi risiko bangkrut',
      solution: 'AI-powered financial forecasting dengan cash flow prediction dan budget planning',
      icon: DollarSign
    },
    {
      category: 'Customer Experience',
      title: 'Omnichannel Customer Support System',
      description: 'UMKM perlu unified communication platform untuk WhatsApp, Telegram, Instagram DM, dll',
      priority: 'high',
      impact: 'Dapat meningkatkan customer satisfaction hingga 40% dan retention rate 25%',
      solution: 'Integrated customer support dashboard dengan AI chatbot dan ticket management',
      icon: Users
    },
    {
      category: 'Supply Chain',
      title: 'Smart Supplier Management & Procurement',
      description: 'Kesulitan mencari supplier terpercaya, negotiate harga, dan manage purchase orders',
      priority: 'medium',
      impact: 'Dapat mengurangi cost of goods sold hingga 20% dan meningkatkan efisiensi procurement',
      solution: 'Supplier marketplace dengan automated procurement dan price comparison',
      icon: ShoppingBag
    },
    {
      category: 'Digital Marketing',
      title: 'Advanced SEO & Local Business Optimization',
      description: 'UMKM perlu visibility di Google Search, Google Maps, dan platform digital lainnya',
      priority: 'medium',
      impact: 'Dapat meningkatkan organic traffic hingga 150% dan foot traffic 30%',
      solution: 'Local SEO automation dengan Google My Business optimization dan review management',
      icon: TrendingUp
    },
    {
      category: 'Business Intelligence',
      title: 'Predictive Analytics & Market Insights',
      description: 'UMKM perlu data-driven decision making dan market trend analysis',
      priority: 'medium',
      impact: 'Dapat meningkatkan revenue growth rate hingga 45% dengan better decision making',
      solution: 'AI-powered market analysis dengan competitor tracking dan demand forecasting',
      icon: Target
    },
    {
      category: 'Operational Efficiency',
      title: 'IoT Integration & Smart Store Management',
      description: 'Automatic monitoring untuk temperature, inventory, security, dan energy consumption',
      priority: 'low',
      impact: 'Dapat mengurangi operational cost hingga 25% dan meningkatkan product quality',
      solution: 'IoT sensors integration dengan automated alerts dan energy management',
      icon: Zap
    }
  ];

  const recommendations: UMKMRecommendation[] = [
    {
      title: 'AI Financial Advisor Dashboard',
      description: 'Comprehensive financial management dengan AI-powered insights dan recommendations',
      features: [
        'Cash flow forecasting 3-6 bulan ke depan',
        'Automated expense categorization',
        'Profit margin analysis per produk',
        'Tax calculation dan reminder',
        'Investment recommendation',
        'Credit score monitoring'
      ],
      benefit: 'Meningkatkan profitabilitas 35% dan mengurangi risiko financial stress',
      urgency: 'urgent'
    },
    {
      title: 'Unified Customer Communication Hub',
      description: 'All-in-one customer support platform untuk semua channel komunikasi',
      features: [
        'WhatsApp Business API integration',
        'Instagram/Facebook Messenger',
        'Telegram Bot automation',
        'Email marketing campaigns',
        'SMS notifications',
        'Live chat widget untuk website'
      ],
      benefit: 'Meningkatkan customer satisfaction 40% dan sales conversion 25%',
      urgency: 'urgent'
    },
    {
      title: 'Smart Supplier Marketplace',
      description: 'Platform untuk mencari, compare, dan manage semua supplier dalam satu tempat',
      features: [
        'Supplier discovery dengan rating system',
        'Price comparison automation',
        'Purchase order management',
        'Quality control tracking',
        'Payment terms negotiation',
        'Supplier performance analytics'
      ],
      benefit: 'Mengurangi COGS hingga 20% dan meningkatkan supply chain efficiency',
      urgency: 'important'
    },
    {
      title: 'Local SEO & Digital Presence Manager',
      description: 'Automated digital marketing untuk meningkatkan online visibility',
      features: [
        'Google My Business optimization',
        'Local SEO automation',
        'Review management system',
        'Social media scheduler',
        'Website builder dengan SEO',
        'Local directory submissions'
      ],
      benefit: 'Meningkatkan organic traffic 150% dan brand awareness',
      urgency: 'important'
    },
    {
      title: 'Business Intelligence & Market Analysis',
      description: 'Data analytics platform untuk strategic decision making',
      features: [
        'Sales trend analysis',
        'Customer behavior insights',
        'Competitor monitoring',
        'Market demand forecasting',
        'Product recommendation engine',
        'Pricing optimization'
      ],
      benefit: 'Meningkatkan revenue growth 45% dengan data-driven decisions',
      urgency: 'important'
    },
    {
      title: 'IoT Smart Store Solution',
      description: 'Internet of Things integration untuk automated store management',
      features: [
        'Temperature monitoring untuk F&B',
        'Inventory level sensors',
        'Security camera dengan AI',
        'Energy consumption tracking',
        'Air quality monitoring',
        'Foot traffic analytics'
      ],
      benefit: 'Mengurangi operational cost 25% dan meningkatkan product quality',
      urgency: 'nice-to-have'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-700 bg-red-100 border-red-200';
      case 'medium': return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      case 'low': return 'text-green-700 bg-green-100 border-green-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return 'text-red-700 bg-red-100 border-red-200';
      case 'important': return 'text-orange-700 bg-orange-100 border-orange-200';
      case 'nice-to-have': return 'text-blue-700 bg-blue-100 border-blue-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <Lightbulb size={32} />
          <div>
            <h1 className="text-2xl font-bold">UMKM Business Analysis</h1>
            <p className="opacity-90">Identifikasi gap dan rekomendasi untuk ekosistem UMKM modern</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
            <div className="text-3xl font-bold">15+</div>
            <div className="text-sm opacity-90">Fitur Baru Diidentifikasi</div>
          </div>
          <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
            <div className="text-3xl font-bold">85%</div>
            <div className="text-sm opacity-90">UMKM Butuh Solusi Ini</div>
          </div>
          <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
            <div className="text-3xl font-bold">40%</div>
            <div className="text-sm opacity-90">Potensi Peningkatan Revenue</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl shadow-lg p-2">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab('gaps')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'gaps'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <AlertTriangle size={18} />
              <span>Market Gaps Analysis</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'recommendations'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <Lightbulb size={18} />
              <span>Feature Recommendations</span>
            </div>
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'gaps' && (
        <div className="space-y-4">
          {identifiedGaps.map((gap, index) => {
            const Icon = gap.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={24} className="text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{gap.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(gap.priority)}`}>
                        {gap.priority.toUpperCase()} PRIORITY
                      </span>
                    </div>
                    
                    <p className="text-sm text-blue-600 font-medium mb-2">{gap.category}</p>
                    <p className="text-gray-700 mb-4">{gap.description}</p>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                        <h4 className="font-semibold text-green-800 mb-2">💡 Potential Impact</h4>
                        <p className="text-sm text-green-700">{gap.impact}</p>
                      </div>
                      
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <h4 className="font-semibold text-blue-800 mb-2">🚀 Proposed Solution</h4>
                        <p className="text-sm text-blue-700">{gap.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'recommendations' && (
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{rec.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(rec.urgency)}`}>
                      {rec.urgency.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4">{rec.description}</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">✨ Key Features</h4>
                  <ul className="space-y-2">
                    {rec.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-4">
                    <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                      <TrendingUp size={16} className="mr-2" />
                      Expected Benefit
                    </h4>
                    <p className="text-sm text-green-700 font-medium">{rec.benefit}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};