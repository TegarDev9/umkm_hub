import React from 'react';
import { Clock, CheckCircle, AlertCircle, User, ShoppingBag, Megaphone, ChefHat } from 'lucide-react';

export const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'order',
      title: 'New order received',
      description: 'Order #1234 from Budi Santoso - Gudeg Special',
      time: '2 minutes ago',
      status: 'new',
      icon: ShoppingBag,
      avatar: 'BS',
    },
    {
      id: 2,
      type: 'campaign',
      title: 'Campaign published',
      description: 'Gudeg Special promotion went live on TikTok & Instagram',
      time: '15 minutes ago',
      status: 'success',
      icon: Megaphone,
      avatar: null,
    },
    {
      id: 3,
      type: 'kitchen',
      title: 'Order completed',
      description: 'Order #1230 is ready for pickup - Customer notified',
      time: '32 minutes ago',
      status: 'ready',
      icon: ChefHat,
      avatar: null,
    },
    {
      id: 4,
      type: 'user',
      title: 'New customer registered',
      description: 'Sari Dewi joined and placed first order',
      time: '1 hour ago',
      status: 'info',
      icon: User,
      avatar: 'SD',
    },
    {
      id: 5,
      type: 'order',
      title: 'Payment confirmed',
      description: 'Order #1228 payment verified - Rp 45,000',
      time: '2 hours ago',
      status: 'success',
      icon: CheckCircle,
      avatar: null,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'success': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'ready': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'info': return 'text-purple-600 bg-purple-50 border-purple-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
          <p className="text-sm text-gray-500 mt-1">Latest updates from your business</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium px-3 py-1 hover:bg-blue-50 rounded-lg transition-colors">
          View all
        </button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          
          return (
            <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
              <div className="flex-shrink-0">
                {activity.avatar ? (
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">{activity.avatar}</span>
                  </div>
                ) : (
                  <div className={`p-2.5 rounded-xl border ${getStatusColor(activity.status)}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {activity.title}
                    </p>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{activity.description}</p>
                  </div>
                  <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(activity.status)}`}>
                    {activity.status}
                  </span>
                </div>
                <div className="flex items-center mt-2 text-xs text-gray-400">
                  <Clock className="w-3 h-3 mr-1" />
                  {activity.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <button className="w-full text-center text-sm text-gray-600 hover:text-gray-900 font-medium py-2 hover:bg-gray-50 rounded-lg transition-colors">
          Load more activities
        </button>
      </div>
    </div>
  );
};