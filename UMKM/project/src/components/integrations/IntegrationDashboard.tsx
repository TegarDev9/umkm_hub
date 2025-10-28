import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  MessageCircle, 
  Phone, 
  Mail, 
  Settings, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Send,
  Bot,
  Globe,
  Smartphone
} from 'lucide-react';
import IntegrationService from '../../services/IntegrationService';

interface IntegrationHealth {
  n8n: boolean;
  make: boolean;
  telegram: boolean;
  whatsapp: boolean;
}

export const IntegrationDashboard: React.FC = () => {
  const [health, setHealth] = useState<IntegrationHealth>({
    n8n: false,
    make: false,
    telegram: false,
    whatsapp: false
  });
  const [loading, setLoading] = useState(true);
  const [testResults, setTestResults] = useState<string[]>([]);

  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    setLoading(true);
    try {
      const healthStatus = await IntegrationService.checkIntegrationsHealth();
      setHealth(healthStatus);
    } catch (error) {
      console.error('Health check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const testTelegramIntegration = async () => {
    setTestResults(prev => [...prev, '🤖 Testing Telegram integration...']);
    
    const success = await IntegrationService.sendTelegramMessage(`
🧪 <b>Test Message dari UMKM Hub!</b>

📅 Waktu: ${new Date().toLocaleString('id-ID')}
🔧 Status: Integration test berhasil
✅ Telegram bot berjalan dengan baik!

<i>Pesan ini dikirim otomatis untuk testing integrasi.</i>
    `);

    if (success) {
      setTestResults(prev => [...prev, '✅ Telegram integration berhasil!']);
    } else {
      setTestResults(prev => [...prev, '❌ Telegram integration gagal!']);
    }
  };

  const testWhatsAppIntegration = async () => {
    setTestResults(prev => [...prev, '📱 Testing WhatsApp integration...']);
    
    // Test dengan nomor demo
    const success = await IntegrationService.sendWhatsAppMessage(
      '+6281234567890', // Demo number
      'Test message dari UMKM Hub! 🎉\n\nIntegrasi WhatsApp Business berjalan dengan baik.'
    );

    if (success) {
      setTestResults(prev => [...prev, '✅ WhatsApp integration berhasil!']);
    } else {
      setTestResults(prev => [...prev, '❌ WhatsApp integration gagal!']);
    }
  };

  const testN8nWorkflow = async () => {
    setTestResults(prev => [...prev, '⚡ Testing n8n workflow...']);
    
    const success = await IntegrationService.triggerN8nWorkflow('test-workflow', {
      type: 'integration-test',
      timestamp: new Date().toISOString(),
      testData: {
        message: 'Testing n8n integration dari UMKM Hub',
        status: 'active'
      }
    });

    if (success) {
      setTestResults(prev => [...prev, '✅ n8n workflow berhasil dijalankan!']);
    } else {
      setTestResults(prev => [...prev, '❌ n8n workflow gagal!']);
    }
  };

  const testMakeScenario = async () => {
    setTestResults(prev => [...prev, '🔄 Testing Make.com scenario...']);
    
    const success = await IntegrationService.triggerMakeScenario('test-scenario', {
      type: 'integration-test',
      timestamp: new Date().toISOString(),
      testData: {
        message: 'Testing Make.com integration dari UMKM Hub',
        status: 'active'
      }
    });

    if (success) {
      setTestResults(prev => [...prev, '✅ Make.com scenario berhasil dijalankan!']);
    } else {
      setTestResults(prev => [...prev, '❌ Make.com scenario gagal!']);
    }
  };

  const getStatusIcon = (status: boolean) => {
    if (loading) return <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>;
    return status ? <CheckCircle className="text-green-500" size={20} /> : <XCircle className="text-red-500" size={20} />;
  };

  const integrations = [
    {
      name: 'n8n.io Workflows',
      description: 'Workflow automation dan business process',
      status: health.n8n,
      icon: Zap,
      color: 'orange',
      testFunction: testN8nWorkflow
    },
    {
      name: 'Make.com Scenarios',
      description: 'Advanced automation scenarios',
      status: health.make,
      icon: Settings,
      color: 'purple',
      testFunction: testMakeScenario
    },
    {
      name: 'Telegram Bot',
      description: 'Notifikasi dan chat automation',
      status: health.telegram,
      icon: MessageCircle,
      color: 'blue',
      testFunction: testTelegramIntegration
    },
    {
      name: 'WhatsApp Business',
      description: 'Customer communication via WhatsApp',
      status: health.whatsapp,
      icon: Phone,
      color: 'green',
      testFunction: testWhatsAppIntegration
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Integration Dashboard</h1>
            <p className="opacity-90">Kelola semua integrasi automation dan komunikasi</p>
          </div>
          <button
            onClick={checkHealth}
            disabled={loading}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition-colors backdrop-blur-sm"
          >
            {loading ? 'Checking...' : 'Refresh Status'}
          </button>
        </div>
      </div>

      {/* Integration Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {integrations.map((integration, index) => {
          const Icon = integration.icon;
          return (
            <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${integration.color}-100`}>
                  <Icon className={`text-${integration.color}-600`} size={24} />
                </div>
                {getStatusIcon(integration.status)}
              </div>
              
              <h3 className="font-bold text-gray-900 mb-2">{integration.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{integration.description}</p>
              
              <div className="space-y-2">
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  integration.status 
                    ? 'text-green-700 bg-green-100' 
                    : 'text-red-700 bg-red-100'
                }`}>
                  {integration.status ? '✅ Connected' : '❌ Disconnected'}
                </div>
                
                <button
                  onClick={integration.testFunction}
                  className={`w-full mt-3 bg-${integration.color}-600 hover:bg-${integration.color}-700 text-white py-2 px-4 rounded-xl text-sm font-medium transition-colors`}
                >
                  Test Integration
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Test Results */}
      {testResults.length > 0 && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Test Results</h3>
            <button
              onClick={() => setTestResults([])}
              className="text-gray-500 hover:text-gray-700 text-sm"
            >
              Clear Results
            </button>
          </div>
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {testResults.map((result, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-sm font-mono">{result}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date().toLocaleTimeString('id-ID')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Configuration Guide */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">📋 Setup Configuration</h3>
        
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <h4 className="font-semibold text-blue-800 mb-2">🔧 Environment Variables Required</h4>
            <div className="text-sm text-blue-700 space-y-1 font-mono">
              <p>VITE_N8N_WEBHOOK_URL=https://your-n8n.com/webhook</p>
              <p>VITE_N8N_API_KEY=your-n8n-api-key</p>
              <p>VITE_MAKE_WEBHOOK_URL=https://hook.make.com/webhook</p>
              <p>VITE_MAKE_API_KEY=your-make-api-key</p>
              <p>VITE_TELEGRAM_BOT_TOKEN=your-bot-token</p>
              <p>VITE_TELEGRAM_CHAT_ID=your-chat-id</p>
              <p>VITE_WHATSAPP_PHONE_ID=your-phone-id</p>
              <p>VITE_WHATSAPP_ACCESS_TOKEN=your-access-token</p>
            </div>
          </div>

          <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
            <h4 className="font-semibold text-green-800 mb-2">✅ Automatic Workflows</h4>
            <div className="text-sm text-green-700 space-y-1">
              <p>• <strong>New Order:</strong> Auto-notify kitchen via Telegram</p>
              <p>• <strong>Payment Confirmed:</strong> Send WhatsApp confirmation to customer</p>
              <p>• <strong>Status Update:</strong> Real-time notifications</p>
              <p>• <strong>Marketing Campaign:</strong> Auto-publish to social media</p>
              <p>• <strong>Google Sheets Sync:</strong> Real-time data synchronization</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};