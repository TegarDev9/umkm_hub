import React from 'react';
import { TrendingUp, DollarSign, ShoppingBag, Star } from 'lucide-react';
import type { Analytics } from '../types';

interface AnalyticsProps {
  data: Analytics;
}

export const AnalyticsComponent: React.FC<AnalyticsProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      {/* Revenue Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Daily Revenue</p>
              <p className="text-2xl font-bold text-green-600">
                Rp {data.revenue.daily.toLocaleString()}
              </p>
            </div>
            <DollarSign size={32} className="text-green-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Weekly Revenue</p>
              <p className="text-2xl font-bold text-blue-600">
                Rp {data.revenue.weekly.toLocaleString()}
              </p>
            </div>
            <TrendingUp size={32} className="text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Monthly Revenue</p>
              <p className="text-2xl font-bold text-purple-600">
                Rp {data.revenue.monthly.toLocaleString()}
              </p>
            </div>
            <ShoppingBag size={32} className="text-purple-500" />
          </div>
        </div>
      </div>

      {/* Orders & Social Media Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders Statistics */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Order Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Orders</span>
              <span className="font-semibold">{data.orders.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Completed Orders</span>
              <span className="font-semibold text-green-600">{data.orders.completed}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Conversion Rate</span>
              <span className="font-semibold text-blue-600">{data.orders.conversionRate}%</span>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Completion Rate</span>
                <span>{((data.orders.completed / data.orders.total) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${(data.orders.completed / data.orders.total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Performance */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Social Media Performance</h3>
          <div className="space-y-3">
            {data.socialMedia.map(platform => (
              <div key={platform.platform} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    {platform.platform === 'TikTok' ? '🎵' : 
                     platform.platform === 'Instagram' ? '📷' : '📺'}
                  </div>
                  <div>
                    <p className="font-medium">{platform.platform}</p>
                    <p className="text-sm text-gray-600">{platform.posts} posts</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">{platform.engagement}%</p>
                  <p className="text-xs text-gray-600">engagement</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Items */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Popular Items</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Rank</th>
                <th className="text-left py-2">Item Name</th>
                <th className="text-center py-2">Orders</th>
                <th className="text-right py-2">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {data.popularItems.map((item, index) => (
                <tr key={item.itemId} className="border-b hover:bg-gray-50">
                  <td className="py-3">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-lg">#{index + 1}</span>
                      {index === 0 && <Star size={16} className="text-yellow-500" />}
                    </div>
                  </td>
                  <td className="py-3 font-medium">{item.name}</td>
                  <td className="py-3 text-center">{item.orders}</td>
                  <td className="py-3 text-right font-semibold text-green-600">
                    Rp {item.revenue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};