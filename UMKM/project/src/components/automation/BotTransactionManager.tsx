import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Phone,
  TrendingUp,
  Clock,
  CheckCircle,
  Bot,
  Activity,
  Settings
} from 'lucide-react';
import TelegramBotService from '../../services/TelegramBotService';
import WhatsAppBotService from '../../services/WhatsAppBotService';

interface BotMetrics {
  telegram: {
    activeChats: number;
    ordersToday: number;
    revenue: number;
    conversionRate: number;
  };
  whatsapp: {
    activeChats: number;
    ordersToday: number;
    revenue: number;
    conversionRate: number;
  };
}

interface RecentOrder {
  id: string;
  platform: 'telegram' | 'whatsapp';
  customerName: string;
  total: number;
  status: string;
  timestamp: Date;
}

export const BotTransactionManager: React.FC = () => {
  const [metrics, setMetrics] = useState<BotMetrics>({
    telegram: { activeChats: 0, ordersToday: 0, revenue: 0, conversionRate: 0 },
    whatsapp: { activeChats: 0, ordersToday: 0, revenue: 0, conversionRate: 0 }
  });
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [botStatus, setBotStatus] = useState({ telegram: false, whatsapp: false });

  useEffect(() => {
    loadBotMetrics();
    loadRecentOrders();
    checkBotStatus();
    
    // Refresh data every 30 seconds
    const interval = setInterval(() => {
      loadBotMetrics();
      loadRecentOrders();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const loadBotMetrics = async () => {
    try {
      // Mock data for bot metrics
      const mockMetrics: BotMetrics = {
        telegram: {
          activeChats: 24,
          ordersToday: 18,
          revenue: 450000,
          conversionRate: 75.0
        },
        whatsapp: {
          activeChats: 31,
          ordersToday: 23,
          revenue: 575000,
          conversionRate: 74.2
        }
      };

      setMetrics(mockMetrics);
    } catch (error) {
      console.error('Error loading bot metrics:', error);
    }
  };

  const loadRecentOrders = async () => {
    try {
      const mockOrders: RecentOrder[] = [
        {
          id: 'TG123456',
          platform: 'telegram',
          customerName: 'Budi Telegram',
          total: 43000,
          status: 'confirmed',
          timestamp: new Date(Date.now() - 5 * 60 * 1000)
        },
        {
          id: 'WA789012',
          platform: 'whatsapp',
          customerName: 'Sari WhatsApp',
          total: 25000,
          status: 'preparing',
          timestamp: new Date(Date.now() - 12 * 60 * 1000)
        },
        {
          id: 'TG456789',
          platform: 'telegram',
          customerName: 'Ahmad Telegram',
          total: 67000,
          status: 'ready',
          timestamp: new Date(Date.now() - 25 * 60 * 1000)
        },
        {
          id: 'WA345678',
          platform: 'whatsapp',
          customerName: 'Rina WhatsApp',
          total: 38000,
          status: 'delivered',
          timestamp: new Date(Date.now() - 45 * 60 * 1000)
        }
      ];

      setRecentOrders(mockOrders);
      setLoading(false);
    } catch (error) {
      console.error('Error loading recent orders:', error);
      setLoading(false);
    }
  };

  const checkBotStatus = async () => {
    try {
      const telegramStatus = await TelegramBotService.initialize();
      const whatsappStatus = await WhatsAppBotService.initialize();
      
      setBotStatus({
        telegram: telegramStatus,
        whatsapp: whatsappStatus
      });
    } catch (error) {
      console.error('Error checking bot status:', error);
    }
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Baru saja';
    if (diffInMinutes < 60) return `${diffInMinutes} menit lalu`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} jam lalu`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} hari lalu`;
  };

  const getPlatformColor = (platform: string) => {
    return platform === 'telegram' ? 'text-blue-600 bg-blue-100' : 'text-green-600 bg-green-100';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-blue-700 bg-blue-100';
      case 'preparing': return 'text-orange-700 bg-orange-100';
      case 'ready': return 'text-purple-700 bg-purple-100';
      case 'delivered': return 'text-green-700 bg-green-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-700 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <Bot size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Bot Transaction Center</h1>
              <p className="text-lg opacity-90">Automated sales via Telegram & WhatsApp</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">
              {formatCurrency(metrics.telegram.revenue + metrics.whatsapp.revenue)}
            </div>
            <div className="text-sm opacity-90">Total Revenue Today</div>
          </div>
        </div>

        {/* Bot Status Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <MessageCircle size={20} />
                <span className="font-semibold">Telegram Bot</span>
              </div>
              <div className={`w-3 h-3 rounded-full ${botStatus.telegram ? 'bg-green-400' : 'bg-red-400'}`} />
            </div>
            <div className="text-sm opacity-90">
              {botStatus.telegram ? '✅ Online & Ready' : '❌ Offline'}
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Phone size={20} />
                <span className="font-semibold">WhatsApp Bot</span>
              </div>
              <div className={`w-3 h-3 rounded-full ${botStatus.whatsapp ? 'bg-green-400' : 'bg-red-400'}`} />
            </div>
            <div className="text-sm opacity-90">
              {botStatus.whatsapp ? '✅ Online & Ready' : '❌ Offline'}
            </div>
          </div>
        </div>
      </div>

      {/* Bot Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Telegram Metrics */}
        <div className="bg-white rounded-2xl border border-blue-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <MessageCircle size={24} className="text-blue-600" />
            </div>
            <span className="text-blue-600 text-sm font-medium">Telegram</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Active Chats</span>
              <span className="font-bold text-gray-900">{metrics.telegram.activeChats}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Orders Today</span>
              <span className="font-bold text-blue-600">{metrics.telegram.ordersToday}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Revenue</span>
              <span className="font-bold text-green-600">{formatCurrency(metrics.telegram.revenue)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Conversion</span>
              <span className="font-bold text-purple-600">{metrics.telegram.conversionRate}%</span>
            </div>
          </div>
        </div>

        {/* WhatsApp Metrics */}
        <div className="bg-white rounded-2xl border border-green-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Phone size={24} className="text-green-600" />
            </div>
            <span className="text-green-600 text-sm font-medium">WhatsApp</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Active Chats</span>
              <span className="font-bold text-gray-900">{metrics.whatsapp.activeChats}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Orders Today</span>
              <span className="font-bold text-blue-600">{metrics.whatsapp.ordersToday}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Revenue</span>
              <span className="font-bold text-green-600">{formatCurrency(metrics.whatsapp.revenue)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Conversion</span>
              <span className="font-bold text-purple-600">{metrics.whatsapp.conversionRate}%</span>
            </div>
          </div>
        </div>

        {/* Combined Stats */}
        <div className="bg-white rounded-2xl border border-purple-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <TrendingUp size={24} className="text-purple-600" />
            </div>
            <span className="text-purple-600 text-sm font-medium">Combined</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Chats</span>
              <span className="font-bold text-gray-900">{metrics.telegram.activeChats + metrics.whatsapp.activeChats}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Orders</span>
              <span className="font-bold text-blue-600">{metrics.telegram.ordersToday + metrics.whatsapp.ordersToday}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Revenue</span>
              <span className="font-bold text-green-600">{formatCurrency(metrics.telegram.revenue + metrics.whatsapp.revenue)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Avg Conversion</span>
              <span className="font-bold text-purple-600">{((metrics.telegram.conversionRate + metrics.whatsapp.conversionRate) / 2).toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Performance Score */}
        <div className="bg-white rounded-2xl border border-orange-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Activity size={24} className="text-orange-600" />
            </div>
            <span className="text-orange-600 text-sm font-medium">Performance</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Response Time</span>
              <span className="font-bold text-green-600">{'<2s'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Uptime</span>
              <span className="font-bold text-green-600">99.9%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Success Rate</span>
              <span className="font-bold text-blue-600">97.8%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Customer Sat.</span>
              <span className="font-bold text-purple-600">4.8/5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bot Orders */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Recent Bot Orders</h2>
            <p className="text-sm text-gray-500">Orders from Telegram & WhatsApp automation</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
            View All Orders
          </button>
        </div>

        <div className="space-y-4">
          {recentOrders.map(order => (
            <div key={order.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    order.platform === 'telegram' ? 'bg-blue-100' : 'bg-green-100'
                  }`}>
                    {order.platform === 'telegram' ? 
                      <MessageCircle size={20} className="text-blue-600" /> :
                      <Phone size={20} className="text-green-600" />
                    }
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Order #{order.id}</h3>
                    <p className="text-sm text-gray-600">{order.customerName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{formatCurrency(order.total)}</div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className={`px-2 py-1 rounded-full ${getPlatformColor(order.platform)}`}>
                  {order.platform.toUpperCase()}
                </span>
                <div className="flex items-center space-x-1">
                  <Clock size={12} />
                  <span>{formatTimeAgo(order.timestamp)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bot Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Telegram Bot Config */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <MessageCircle size={24} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Telegram Bot</h3>
                <p className="text-sm text-gray-500">Sales automation via Telegram</p>
              </div>
            </div>
            <div className={`w-4 h-4 rounded-full ${botStatus.telegram ? 'bg-green-400' : 'bg-red-400'}`} />
          </div>

          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 mb-2">🤖 Features Active</h4>
              <div className="space-y-1 text-sm text-blue-700">
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Automated menu display</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Shopping cart management</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Payment link generation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Order status tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Kitchen notifications</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="font-semibold text-gray-800 mb-2">📊 Bot Commands</h4>
              <div className="text-xs text-gray-600 space-y-1 font-mono">
                <div>/start - Welcome message</div>
                <div>/menu - Show product catalog</div>
                <div>/cart - View shopping cart</div>
                <div>/order - Start checkout flow</div>
                <div>/status - Check order status</div>
                <div>/promo - Show current promos</div>
                <div>/help - Customer support</div>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Bot Config */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Phone size={24} className="text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">WhatsApp Bot</h3>
                <p className="text-sm text-gray-500">Sales automation via WhatsApp Business</p>
              </div>
            </div>
            <div className={`w-4 h-4 rounded-full ${botStatus.whatsapp ? 'bg-green-400' : 'bg-red-400'}`} />
          </div>

          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <h4 className="font-semibold text-green-800 mb-2">💬 Features Active</h4>
              <div className="space-y-1 text-sm text-green-700">
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Natural language processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Interactive button responses</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Payment QR code generation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Voice note order processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={12} />
                  <span>Automated order confirmation</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="font-semibold text-gray-800 mb-2">💭 Trigger Keywords</h4>
              <div className="text-xs text-gray-600 space-y-1">
                <div>"MENU", "DAFTAR", "MAKANAN"</div>
                <div>"ORDER", "PESAN", "BELI"</div>
                <div>"PROMO", "DISKON", "PENAWARAN"</div>
                <div>"BANTUAN", "HELP", "CUSTOMER SERVICE"</div>
                <div>"HALO", "HAI", "HI" - Welcome message</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bot Management Actions */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">🎛️ Bot Management</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={async () => {
              const success = await TelegramBotService.initialize();
              alert(success ? '✅ Telegram bot restarted!' : '❌ Failed to restart Telegram bot');
              checkBotStatus();
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl transition-colors"
          >
            <MessageCircle size={20} className="mx-auto mb-2" />
            <div className="text-sm font-medium">Restart Telegram Bot</div>
          </button>

          <button
            onClick={async () => {
              const success = await WhatsAppBotService.initialize();
              alert(success ? '✅ WhatsApp bot restarted!' : '❌ Failed to restart WhatsApp bot');
              checkBotStatus();
            }}
            className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl transition-colors"
          >
            <Phone size={20} className="mx-auto mb-2" />
            <div className="text-sm font-medium">Restart WhatsApp Bot</div>
          </button>

          <button
            onClick={() => {
              loadBotMetrics();
              loadRecentOrders();
              alert('🔄 Data refreshed!');
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-xl transition-colors"
          >
            <Activity size={20} className="mx-auto mb-2" />
            <div className="text-sm font-medium">Refresh Data</div>
          </button>

          <button
            onClick={() => alert('⚙️ Bot configuration panel coming soon!')}
            className="bg-gray-600 hover:bg-gray-700 text-white p-4 rounded-xl transition-colors"
          >
            <Settings size={20} className="mx-auto mb-2" />
            <div className="text-sm font-medium">Bot Settings</div>
          </button>
        </div>
      </div>

      {/* Setup Guide */}
      <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 border border-blue-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">🚀 Setup Guide</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-blue-800 mb-3">📱 Telegram Bot Setup</h4>
            <div className="space-y-2 text-sm text-blue-700">
              <div className="flex items-start space-x-2">
                <span className="font-bold">1.</span>
                <span>Create bot via @BotFather di Telegram</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-bold">2.</span>
                <span>Get bot token dan set VITE_TELEGRAM_BOT_TOKEN</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-bold">3.</span>
                <span>Set webhook URL: /api/telegram/webhook</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-bold">4.</span>
                <span>Configure kitchen chat ID untuk notifications</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-green-800 mb-3">💬 WhatsApp Business Setup</h4>
            <div className="space-y-2 text-sm text-green-700">
              <div className="flex items-start space-x-2">
                <span className="font-bold">1.</span>
                <span>Setup WhatsApp Business API account</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-bold">2.</span>
                <span>Get Phone Number ID dan Access Token</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-bold">3.</span>
                <span>Set webhook URL: /api/whatsapp/webhook</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-bold">4.</span>
                <span>Configure message templates untuk automation</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white rounded-xl border border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-2">🔑 Environment Variables Required:</h4>
          <div className="text-xs text-gray-600 font-mono space-y-1">
            <div>VITE_TELEGRAM_BOT_TOKEN=your-bot-token</div>
            <div>VITE_TELEGRAM_KITCHEN_CHAT_ID=kitchen-chat-id</div>
            <div>VITE_WHATSAPP_ACCESS_TOKEN=your-access-token</div>
            <div>VITE_WHATSAPP_PHONE_ID=your-phone-number-id</div>
            <div>VITE_APP_URL=https://your-app.com</div>
          </div>
        </div>
      </div>
    </div>
  );
};