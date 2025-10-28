import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useResponsiveDesign } from './hooks/useResponsiveDesign';
import { OnboardingWelcome } from './components/onboarding/OnboardingWelcome';
import { OnboardingBusiness } from './components/onboarding/OnboardingBusiness';
import { MobileNavigation } from './components/mobile/MobileNavigation';
import { MobileOrderCard } from './components/mobile/MobileOrderCard';
import { XenditPayment } from './components/payment/XenditPayment';
import { N8nWorkflows } from './components/automations/N8nWorkflows';
import { MakeIntegration } from './components/automations/MakeIntegration';
import { UMKMAnalysis } from './components/analysis/UMKMAnalysis';

import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { StatsCards } from './components/dashboard/StatsCards';
import { RecentActivity } from './components/dashboard/RecentActivity';
import { CampaignCard } from './components/campaigns/CampaignCard';
import { OrderCard } from './components/orders/OrderCard';
import { VoiceRecorder } from './components/VoiceRecorder';
import { CampaignEditor } from './components/CampaignEditor';
import { OrderForm } from './components/OrderForm';
import { KitchenDashboard } from './components/KitchenDashboard';
import { AnalyticsComponent } from './components/Analytics';
import { SecurityDashboard } from './components/admin/SecurityDashboard';
import { SystemHealth } from './components/admin/SystemHealth';
import { POSSystem } from './components/pos/POSSystem';
import { BotTransactionManager } from './components/automation/BotTransactionManager';
import { Plus, Filter } from 'lucide-react';
import { 
  mockKitchenTickets, 
  mockCampaigns, 
  mockAnalytics 
} from './utils/mockData';
import ApiService from './services/ApiService';
import type { Campaign, Order, KitchenTicket } from './types';
import './index.css';

type TabType = 'dashboard' | 'campaigns' | 'orders' | 'kitchen' | 'analytics' | 'customers' | 'inventory' | 'notifications' | 'settings' | 'admin' | 'security' | 'system-health' | 'automations' | 'analysis' | 'payment' | 'pos' | 'printer' | 'integrations' | 'bot-sales';

function App() {
  const { t } = useTranslation();
  // Responsive design hook
  const { isMobile } = useResponsiveDesign();
  
  // Onboarding state
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState<'welcome' | 'business' | 'complete'>('welcome');

  
  // App state
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [currentCampaign, setCurrentCampaign] = useState<Partial<Campaign>>({});
  const [orders, setOrders] = useState<Order[]>([]);
  const [kitchenTickets, setKitchenTickets] = useState<KitchenTicket[]>(mockKitchenTickets);
  const [notifications, setNotifications] = useState<string[]>([]);
  
  // Payment state
  const [showPayment, setShowPayment] = useState(false);
  
  // Voice Recording & Campaign Handlers
  const handleTranscriptionComplete = (transcript: string) => {
    const generatedCaption = `🔥 ${transcript}\n\nJangan sampai kelewatan promo ini! Order sekarang juga! 😍`;
    
    setCurrentCampaign({
      id: `campaign-${Date.now()}`,
      title: `Promo ${new Date().toLocaleDateString()}`,
      transcript,
      caption: generatedCaption,
      hashtags: ['#umkm', '#promo', '#viral', '#fyp'],
      platforms: ['tiktok', 'instagram'],
      status: 'draft',
    });

    addNotification('Voice recording transcribed successfully! ✅');
  };

  const handleCampaignSave = async (campaign: Partial<Campaign>) => {
    try {
      // Simulate API call
      console.log('Saving campaign:', campaign);
      setCurrentCampaign({ ...campaign, status: 'draft' });
      addNotification('Campaign saved as draft 📝');
    } catch {
      addNotification('Error saving campaign ❌');
    }
  };

  const handleCampaignSchedule = async (campaign: Partial<Campaign>, scheduleDate: Date) => {
    try {
      // Simulate n8n webhook call
      await ApiService.sendToN8N('promo-scheduler', {
        campaignId: campaign.id,
        platforms: campaign.platforms,
        caption: campaign.caption,
        hashtags: campaign.hashtags,
        scheduledAt: scheduleDate.toISOString(),
      });

      setCurrentCampaign({ ...campaign, status: 'scheduled' });

      if (scheduleDate.getTime() <= new Date().getTime()) {
        addNotification('Campaign published successfully! 🚀');
        setTimeout(() => {
          setCurrentCampaign({ ...campaign, status: 'published' });
          addNotification('Content uploaded to social media platforms! 📱');
        }, 3000);
      } else {
        addNotification(`Campaign scheduled for ${scheduleDate.toLocaleString()} ⏰`);
      }
    } catch {
      addNotification('Error scheduling campaign ❌');
    }
  };

  // Order Handlers
  const handleOrderSubmit = async (orderData: Partial<Order>) => {
    try {
      const order = orderData as Order;
      
      // Add to orders list
      setOrders(prev => [...prev, order]);
      
      // Create kitchen ticket
      const kitchenTicket: KitchenTicket = {
        id: `ticket-${Date.now()}`,
        orderId: order.id,
        station: 'Dapur Utama',
        items: order.items,
        priority: 1,
        status: 'pending',
        notes: `Order for ${order.customerName} - ${order.paymentMethod}`,
        notifiedAt: new Date(),
      };
      
      setKitchenTickets(prev => [...prev, kitchenTicket]);

      // Simulate n8n workflow
      await ApiService.sendToN8N('pre-order-flow', {
        orderId: order.id,
        customerName: order.customerName,
        items: order.items,
        total: order.total,
        paymentMethod: order.paymentMethod,
      });

      // Simulate Google Sheets sync
      setTimeout(() => {
        addNotification(`Order #${order.id.slice(-6)} synced to Google Sheets 📊`);
      }, 1000);

      // Simulate Telegram notification
      setTimeout(() => {
        ApiService.sendTelegramMessage(
          'kitchen-chat',
          `🔔 New Order #${order.id.slice(-6)}\n\nCustomer: ${order.customerName}\nTotal: Rp ${order.total.toLocaleString()}\nPayment: ${order.paymentMethod}\n\nItems:\n${order.items.map(item => `• ${item.quantity}x ${item.name}`).join('\n')}`
        );
        addNotification('Kitchen notified via Telegram! 📱');
      }, 2000);

      addNotification(`Order placed successfully! Receipt generated 🧾`);
      
    } catch {
      addNotification('Error placing order ❌');
    }
  };

  // Kitchen Handlers
  const handleUpdateTicket = async (ticketId: string, status: string) => {
    setKitchenTickets(prev =>
      prev.map(ticket =>
        ticket.id === ticketId ? { ...ticket, status: status as KitchenTicket['status'] } : ticket
      )
    );

    const ticket = kitchenTickets.find(t => t.id === ticketId);
    if (ticket) {
      addNotification(`Order #${ticket.orderId.slice(-6)} status updated to ${status} 👨‍🍳`);
      
      if (status === 'ready') {
        // Notify customer
        setTimeout(() => {
          addNotification('Customer notified that order is ready for pickup! 📞');
        }, 1000);
      }
    }
  };

  // Utility functions
  const addNotification = (message: string) => {
    setNotifications(prev => [message, ...prev.slice(0, 9)]);
  };

  // Onboarding handlers
  const handleOnboardingNext = () => {
    if (onboardingStep === 'welcome') {
      setOnboardingStep('business');
    }
  };

  const handleOnboardingBack = () => {
    if (onboardingStep === 'business') {
      setOnboardingStep('welcome');
    }
  };

  const handleBusinessSetup = () => {
    setShowOnboarding(false);
  };

  const getPageTitle = (tab: TabType) => {
    switch (tab) {
      case 'dashboard': return { title: t('dashboard'), subtitle: t('dashboardSubtitle', 'Welcome back! Here\'s what\'s happening with your business.') };
      case 'campaigns': return { title: t('campaigns'), subtitle: t('campaignsSubtitle', 'Manage your social media campaigns and promotions.') };
      case 'orders': return { title: t('orders'), subtitle: t('ordersSubtitle', 'Track and manage customer orders.') };
      case 'kitchen': return { title: t('kitchen'), subtitle: t('kitchenSubtitle', 'Real-time order queue and preparation status.') };
      case 'analytics': return { title: t('analytics'), subtitle: t('analyticsSubtitle', 'Insights and performance metrics.') };
      case 'customers': return { title: 'Customer Management', subtitle: 'Manage customer relationships and data.' };
      case 'inventory': return { title: 'Inventory Management', subtitle: 'Track stock levels and menu items.' };
      case 'notifications': return { title: 'Notifications', subtitle: 'System alerts and updates.' };
      case 'settings': return { title: 'Settings', subtitle: 'Configure your account and integrations.' };
      case 'admin': return { title: 'Admin Dashboard', subtitle: 'System administration and user management.' };
      case 'security': return { title: 'Security Center', subtitle: 'Monitor threats and system security.' };
      case 'system-health': return { title: 'System Health', subtitle: 'Monitor system performance and uptime.' };
      case 'automations': return { title: 'Automation Hub', subtitle: 'n8n workflows and Make.com scenarios.' };
      case 'analysis': return { title: 'Business Analysis', subtitle: 'UMKM market gaps and recommendations.' };
      case 'payment': return { title: 'Payment Gateway', subtitle: 'Xendit payment integration and management.' };
      case 'pos': return { title: 'Point of Sale', subtitle: 'Complete POS system with thermal printer integration.' };
      case 'printer': return { title: 'Thermal Printer', subtitle: 'ESC/POS thermal printer integration for receipts.' };
      case 'integrations': return { title: 'Integration Center', subtitle: 'n8n, Make.com, Telegram, WhatsApp integrations.' };

      case 'bot-sales': return { title: t('botSales'), subtitle: t('botSalesSubtitle', 'Automated transactions via Telegram & WhatsApp bots.') };
      default: return { title: 'Dashboard', subtitle: 'Welcome back!' };
    }
  };

  // Show onboarding if first time
  if (showOnboarding) {
    if (onboardingStep === 'welcome') {
      return <OnboardingWelcome onNext={handleOnboardingNext} />;
    } else if (onboardingStep === 'business') {
      return <OnboardingBusiness onNext={handleBusinessSetup} onBack={handleOnboardingBack} />;
    }
  }

  // Payment Modal
  if (showPayment) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="relative">
          <button
            onClick={() => setShowPayment(false)}
            className="absolute -top-4 -right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg z-10"
          >
            ✕
          </button>
          <XenditPayment
            amount={125000}
            orderId="order-demo-123"
            customerEmail="customer@example.com"
            onSuccess={() => {
              setShowPayment(false);
              addNotification('Payment completed successfully! 🎉');
            }}
            onError={() => {
              addNotification('Payment failed ❌');
            }}
          />
        </div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <StatsCards />
            <div className={`${isMobile ? 'space-y-6' : 'flex gap-6 items-start'}`}>
              <div className={isMobile ? '' : 'flex-2'}>
                <RecentActivity />
              </div>
              <div className={isMobile ? '' : 'flex-1'}>
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button onClick={() => setActiveTab('campaigns')} className="w-full text-left">
                      <div className="bg-red-50 p-4 rounded-lg border border-red-200 hover:bg-red-100 transition-colors">
                        <div className="text-md font-semibold text-red-700">
                          🎤 Create Campaign
                        </div>
                        <div className="text-sm text-red-600 mt-1">
                          Record voice and auto-generate social media content
                        </div>
                      </div>
                    </button>
                    <button onClick={() => setActiveTab('orders')} className="w-full text-left">
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors">
                        <div className="text-md font-semibold text-blue-700">
                          🛒 New Order
                        </div>
                        <div className="text-sm text-blue-600 mt-1">
                          Take customer orders with automatic processing
                        </div>
                      </div>
                    </button>
                    <button onClick={() => setShowPayment(true)} className="w-full text-left">
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200 hover:bg-green-100 transition-colors">
                        <div className="text-md font-semibold text-green-700">
                          💳 Test Payment
                        </div>
                        <div className="text-sm text-green-600 mt-1">
                          Demo Xendit payment integration
                        </div>
                      </div>
                    </button>
                    <button onClick={() => setActiveTab('kitchen')} className="w-full text-left">
                      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200 hover:bg-orange-100 transition-colors">
                        <div className="text-md font-semibold text-orange-700">
                          👨‍🍳 Kitchen Queue
                        </div>
                        <div className="text-sm text-orange-600 mt-1">
                          Manage preparation and order status
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'campaigns':
        return (
          <div className="space-y-6">
            <div className={`${isMobile ? 'space-y-4' : 'flex justify-between items-center'}`}>
              <div className={`${isMobile ? 'space-y-2' : 'flex gap-3'}`}>
                <button className="bg-blue-500 hover:bg-blue-600 px-4 py-3 rounded-lg transition-colors">
                  <div className={`${isMobile ? 'justify-center' : ''} flex items-center gap-2`}>
                      <Plus size={16} color="#ffffff" />
                    <span className="text-white font-semibold">New Campaign</span>
                  </div>
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg transition-colors">
                  <div className={`${isMobile ? 'justify-center' : ''} flex items-center gap-2`}>
                      <Filter size={16} color="#6b7280" />
                    <span className="text-gray-700 font-medium">Filter</span>
                  </div>
                </button>
              </div>
            </div>
            
            {!currentCampaign.transcript ? (
              <VoiceRecorder onTranscriptionComplete={handleTranscriptionComplete} />
            ) : (
              <CampaignEditor
                campaign={currentCampaign}
                onSave={handleCampaignSave}
                onSchedule={handleCampaignSchedule}
              />
            )}
            
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Recent Campaigns</h3>
              <div className={`${isMobile ? 'space-y-4' : 'flex gap-6 flex-wrap'}`}>
                {mockCampaigns.map(campaign => (
                  <div key={campaign.id} className={isMobile ? '' : 'flex-1 min-w-[350px]'}>
                    <CampaignCard campaign={campaign} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 'orders':
        return (
          <div className="space-y-6">
            <div className={`${isMobile ? 'space-y-4' : 'flex justify-between items-center'}`}>
              <div className={`${isMobile ? 'space-y-2' : 'flex gap-3'}`}>
                <button className="bg-blue-500 hover:bg-blue-600 px-4 py-3 rounded-lg transition-colors">
                  <div className={`${isMobile ? 'justify-center' : ''} flex items-center gap-2`}>
                      <Plus size={16} color="#ffffff" />
                    <span className="text-white font-semibold">New Order</span>
                  </div>
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg transition-colors">
                  <div className={`${isMobile ? 'justify-center' : ''} flex items-center gap-2`}>
                      <Filter size={16} color="#6b7280" />
                    <span className="text-gray-700 font-medium">Filter</span>
                  </div>
                </button>
              </div>
            </div>
            
            <OrderForm onOrderSubmit={handleOrderSubmit} />
            
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
              <div className="space-y-4">
                {orders.map(order => (
                  isMobile ? (
                    <MobileOrderCard key={order.id} order={order} />
                  ) : (
                    <OrderCard key={order.id} order={order} />
                  )
                ))}
              </div>
            </div>
          </div>
        );
        
      case 'kitchen':
        return (
          <KitchenDashboard
            tickets={kitchenTickets}
            onUpdateTicket={handleUpdateTicket}
          />
        );
        
      case 'analytics':
        return (
          <AnalyticsComponent data={mockAnalytics} />
        );
        
      case 'security':
        return <SecurityDashboard />;
        
      case 'system-health':
        return <SystemHealth />;
        
      case 'automations':
        return (
          <div className="space-y-8">
            <N8nWorkflows />
            <MakeIntegration />
          </div>
        );
        
      case 'analysis':
        return <UMKMAnalysis />;
        
      case 'payment':
        return (
          <div className="max-w-4xl mx-auto">
            <XenditPayment
              amount={125000}
              orderId="demo-order-123"
              customerEmail="demo@example.com"
              onSuccess={() => addNotification('Payment successful! 🎉')}
              onError={() => addNotification('Payment error ❌')}
            />
          </div>
        );
        
      case 'pos':
        return <POSSystem />;

      case 'bot-sales':
        return <BotTransactionManager />;
       
      case 'integrations':
        return (
          <div>
            {/* Import IntegrationDashboard */}
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Integration Center
              </h3>
              <p className="text-gray-600">n8n.io, Make.com, Telegram, dan WhatsApp integrations tersedia di sistem ini.</p>
              <div className="mt-4 space-y-2">
                <button 
                  onClick={() => setActiveTab('automations')} 
                  className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  <div className="font-medium text-blue-800">⚡ n8n Workflows</div>
                  <div className="text-sm text-blue-600">Business process automation</div>
                </button>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="font-medium text-green-800">✅ Telegram & WhatsApp Integration Active</div>
                  <div className="text-sm text-green-600">Real-time notifications dan customer communication</div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'customers':
        return (
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Customer Management
            </h3>
            <p className="text-gray-600">Customer management features coming soon...</p>
          </div>
        );
        
      case 'inventory':
        return (
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Inventory Management
            </h3>
            <p className="text-gray-600">Inventory management features coming soon...</p>
          </div>
        );
        
      case 'notifications':
        return (
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Notifications
            </h3>
            {notifications.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No notifications yet</p>
            ) : (
              <div className="space-y-4">
                {notifications.map((notification, index) => (
                  <div key={index} className="border-l-4 border-blue-500 bg-blue-50 p-3 rounded-md">
                    <p className="text-sm text-gray-900">{notification}</p>
                    <p className="text-xs text-gray-500 mt-1">Just now</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
        
      case 'settings':
        return (
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Settings & Configuration
            </h3>
            <p className="text-gray-600">Settings panel coming soon...</p>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className={`${isMobile ? 'pb-20' : 'flex h-screen'} bg-gray-50/50`}>
      <div className="flex flex-1">
          {/* Sidebar */}
          {!isMobile && (
            <Sidebar 
              activeTab={activeTab} 
              onTabChange={setActiveTab}
              notifications={notifications}
            />
          )}
          
          {/* Main Content */}
        <div className="flex flex-col flex-1">
            <Header {...getPageTitle(activeTab)} notifications={notifications} />
          <div className={`flex-1 overflow-auto bg-gray-50/50 ${isMobile ? 'pb-4' : ''}`}>
            <div className={isMobile ? 'p-4' : 'p-6'}>
                {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isMobile && (
        <MobileNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          notifications={notifications}
        />
      )}
    </div>
  );
}

export default App;