import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Star, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const StatsCards: React.FC = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: 'Rp 2,450,000',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      description: 'vs last month',
    },
    {
      title: 'Orders Today',
      value: '24',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      description: 'vs yesterday',
    },
    {
      title: 'Active Campaigns',
      value: '6',
      change: '-2.1%',
      trend: 'down',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      description: 'running now',
    },
    {
      title: 'Customer Rating',
      value: '4.8',
      change: '+0.3',
      trend: 'up',
      icon: Star,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      description: 'average rating',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === 'up' ? ArrowUpRight : ArrowDownRight;
        
        return (
          <div key={index} className={`bg-white rounded-2xl border ${stat.borderColor} p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.borderColor} border`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-sm font-medium ${
                stat.trend === 'up' 
                  ? 'text-emerald-700 bg-emerald-100' 
                  : 'text-red-700 bg-red-100'
              }`}>
                <TrendIcon className="w-4 h-4" />
                <span>{stat.change}</span>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-sm font-medium text-gray-900 mb-1">{stat.title}</p>
              <p className="text-xs text-gray-500">{stat.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};