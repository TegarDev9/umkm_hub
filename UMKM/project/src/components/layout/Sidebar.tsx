import React from 'react';
import {
  Home,
  Megaphone,
  ShoppingCart,
  ChefHat,
  BarChart3,
  Settings,
  User,
  Bell,
  Store,
  Users,
  Package,
  Calculator,
  Zap,
  MessageCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

type TabType = 'dashboard' | 'campaigns' | 'orders' | 'kitchen' | 'analytics' | 'customers' | 'inventory' | 'notifications' | 'settings' | 'admin' | 'security' | 'system-health' | 'automations' | 'analysis' | 'payment' | 'pos' | 'printer' | 'integrations' | 'bot-sales';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: TabType) => void;
  notifications?: string[];
}

const Printer = ({ size, className }: { size: number; className: string }) => (
  <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6,9 6,2 18,2 18,9"></polyline>
    <path d="M6,18H4a2,2,0,0,1-2-2V11a2,2,0,0,1,2-2H20a2,2,0,0,1,2,2v5a2,2,0,0,1-2,2H18"></path>
    <rect x="6" y="14" width="12" height="8"></rect>
  </svg>
);
export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, notifications = [] }) => {
  const { t } = useTranslation();

  const menuItems = [
    { id: 'dashboard' as TabType, label: t('dashboard'), icon: Home, badge: null },
    { id: 'campaigns' as TabType, label: t('campaigns'), icon: Megaphone, badge: null },
    { id: 'orders' as TabType, label: t('orders'), icon: ShoppingCart, badge: '3' },
    { id: 'kitchen' as TabType, label: t('kitchen'), icon: ChefHat, badge: '2' },
    { id: 'analytics' as TabType, label: t('analytics'), icon: BarChart3, badge: null },
    { id: 'customers' as TabType, label: t('customers'), icon: Users, badge: null },
    { id: 'inventory' as TabType, label: t('inventory'), icon: Package, badge: null },
    { id: 'pos' as TabType, label: t('pos'), icon: Calculator, badge: null },
    { id: 'printer' as TabType, label: t('printer'), icon: Printer, badge: null },
    { id: 'integrations' as TabType, label: t('integrations'), icon: Zap, badge: null },
    { id: 'bot-sales' as TabType, label: t('botSales'), icon: MessageCircle, badge: 'Auto' },
    { id: 'settings' as TabType, label: t('settings'), icon: Settings, badge: null },
  ];

  return (
    <div className="w-72 bg-white border-r border-gray-200 h-screen flex flex-col shadow-sm">
      {/* Logo & Brand */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
            <Store className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">UMKM Hub</h1>
            <p className="text-sm text-gray-500">Business Management</p>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">Warung Makan Sederhana</p>
            <p className="text-xs text-gray-500">Owner • Online</p>
          </div>
          <div className="relative">
            <Bell className="w-4 h-4 text-gray-400" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all duration-200 group ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 shadow-sm border border-blue-100'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon size={20} className={`transition-colors ${
                    isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
                  }`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    isActive 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100">
        <div className="text-center">
          <div className="text-xs text-gray-400 mb-2">Version 2.1.0</div>
          <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </div>
  );
};