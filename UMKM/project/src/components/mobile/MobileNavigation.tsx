import React from 'react';
import {
  Home,
  ShoppingCart,
  Megaphone,
  ChefHat,
  MessageCircle,
  User,
  Bell
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

type TabType = 'dashboard' | 'campaigns' | 'orders' | 'kitchen' | 'analytics' | 'customers' | 'inventory' | 'notifications' | 'settings' | 'admin' | 'security' | 'system-health' | 'automations' | 'analysis' | 'payment' | 'pos' | 'printer' | 'integrations' | 'bot-sales';

interface MobileNavigationProps {
  activeTab: string;
  onTabChange: (tab: TabType) => void;
  notifications?: string[];
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  activeTab,
  onTabChange,
  notifications = []
}) => {
  const { t } = useTranslation();

  const navItems = [
    { id: 'dashboard' as TabType, label: t('home', 'Home'), icon: Home },
    { id: 'orders' as TabType, label: t('orders'), icon: ShoppingCart, badge: '3' },
    { id: 'bot-sales' as TabType, label: t('bots', 'Bots'), icon: MessageCircle, badge: 'Auto' },
    { id: 'campaigns' as TabType, label: t('marketing', 'Marketing'), icon: Megaphone },
    { id: 'kitchen' as TabType, label: t('kitchen'), icon: ChefHat, badge: '2' }
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50 md:hidden">
        <div className="grid grid-cols-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`relative p-4 flex flex-col items-center justify-center transition-all duration-200 ${
                  isActive
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="relative">
                  <Icon size={20} className={`transition-transform ${isActive ? 'scale-110' : ''}`} />
                  {item.badge && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-xs mt-1 font-medium ${isActive ? 'font-semibold' : ''}`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-blue-600 rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">UH</span>
          </div>
          <div>
            <h1 className="font-bold text-gray-900">UMKM Hub</h1>
            <p className="text-xs text-gray-500">Warung Makan Sederhana</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Notifications */}
          <button className="relative p-2 text-gray-500 hover:text-gray-700">
            <Bell size={20} />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {notifications.length > 9 ? '9+' : notifications.length}
              </span>
            )}
          </button>

          {/* Profile */}
          <button className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
          </button>
        </div>
      </div>
    </>
  );
};