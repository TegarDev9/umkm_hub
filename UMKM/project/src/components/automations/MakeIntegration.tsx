import React, { useState, useEffect } from 'react';
import { Shuffle, Play, Settings, TrendingUp, Clock, Zap, AlertCircle } from 'lucide-react';
import IntegrationService from '../../services/IntegrationService';

interface Scenario {
  id: string;
  name: string;
  description: string;
  trigger: string;
  status: 'active' | 'paused' | 'error';
  executions: number;
  lastRun: Date | null;
  dataTransferred: string;
  operations: number;
}

export const MakeIntegration: React.FC = () => {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScenarios();
  }, []);

  const fetchScenarios = async () => {
    try {
      // Mock data for Make.com scenarios
      const mockScenarios: Scenario[] = [
        {
          id: 'sc-001',
          name: 'Social Media Content Distribution',
          description: 'Automatically distributes voice-generated content to TikTok, Instagram, and YouTube',
          trigger: 'Webhook: Campaign Published',
          status: 'active',
          executions: 234,
          lastRun: new Date(Date.now() - 25 * 60 * 1000), // 25 minutes ago
          dataTransferred: '1.2 GB',
          operations: 1456
        },
        {
          id: 'sc-002',
          name: 'Customer Data Sync',
          description: 'Syncs customer data between UMKM Hub, Google Sheets, and CRM systems',
          trigger: 'Schedule: Every 15 minutes',
          status: 'active',
          executions: 892,
          lastRun: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
          dataTransferred: '450 MB',
          operations: 3421
        },
        {
          id: 'sc-003',
          name: 'Financial Reporting Automation',
          description: 'Generates and distributes daily financial reports to stakeholders',
          trigger: 'Schedule: Daily 6 PM',
          status: 'active',
          executions: 67,
          lastRun: new Date(Date.now() - 22 * 60 * 60 * 1000), // 22 hours ago
          dataTransferred: '25 MB',
          operations: 543
        },
        {
          id: 'sc-004',
          name: 'Inventory Management Flow',
          description: 'Updates inventory across multiple platforms and sends low-stock alerts',
          trigger: 'Webhook: Stock Change',
          status: 'active',
          executions: 1567,
          lastRun: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
          dataTransferred: '89 MB',
          operations: 2134
        },
        {
          id: 'sc-005',
          name: 'Email Marketing Automation',
          description: 'Creates and sends personalized email campaigns based on customer behavior',
          trigger: 'Schedule: Weekly',
          status: 'paused',
          executions: 45,
          lastRun: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
          dataTransferred: '12 MB',
          operations: 234
        },
        {
          id: 'sc-006',
          name: 'Payment Notification System',
          description: 'Sends multi-channel notifications for payment confirmations and failures',
          trigger: 'Webhook: Payment Status',
          status: 'error',
          executions: 334,
          lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          dataTransferred: '67 MB',
          operations: 891
        }
      ];

      setScenarios(mockScenarios);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching Make scenarios:', error);
      setLoading(false);
    }
  };

  const toggleScenario = async (scenarioId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'active' ? 'paused' : 'active';
      
      // Toggle scenario via integration service
      const success = await IntegrationService.triggerMakeScenario('toggle-scenario', {
        scenarioId,
        status: newStatus
      });
      
      if (!success) {
        throw new Error('Failed to toggle scenario');
      }

      setScenarios(prev => 
        prev.map(scenario => 
          scenario.id === scenarioId 
            ? { ...scenario, status: newStatus as 'active' | 'paused' | 'error' }
            : scenario
        )
      );
    } catch (error) {
      console.error('Error toggling scenario:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-700 bg-green-100 border-green-200';
      case 'paused': return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      case 'error': return 'text-red-700 bg-red-100 border-red-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const formatLastRun = (date: Date | null) => {
    if (!date) return 'Never';
    
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <Shuffle size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Make.com Scenarios</h2>
            <p className="text-sm text-gray-500">Advanced Workflow Automation</p>
          </div>
        </div>
        
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
          Create Scenario
        </button>
        
        <button 
          onClick={async () => {
            const health = await IntegrationService.checkIntegrationsHealth();
            alert(`Make.com Status: ${health.make ? '✅ Connected' : '❌ Disconnected'}\nTelegram: ${health.telegram ? '✅ Connected' : '❌ Disconnected'}\nWhatsApp: ${health.whatsapp ? '✅ Connected' : '❌ Disconnected'}`);
          }}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl font-medium transition-colors"
        >
          Check Health
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Active Scenarios</p>
              <p className="text-2xl font-bold text-blue-700">
                {scenarios.filter(s => s.status === 'active').length}
              </p>
            </div>
            <Play size={24} className="text-blue-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Total Executions</p>
              <p className="text-2xl font-bold text-green-700">
                {scenarios.reduce((sum, s) => sum + s.executions, 0).toLocaleString()}
              </p>
            </div>
            <TrendingUp size={24} className="text-green-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600 font-medium">Operations</p>
              <p className="text-2xl font-bold text-orange-700">
                {scenarios.reduce((sum, s) => sum + s.operations, 0).toLocaleString()}
              </p>
            </div>
            <Zap size={24} className="text-orange-500" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Data Processed</p>
              <p className="text-2xl font-bold text-purple-700">2.1 GB</p>
            </div>
            <Shuffle size={24} className="text-purple-500" />
          </div>
        </div>
      </div>

      {/* Scenarios List */}
      <div className="space-y-4">
        {scenarios.map((scenario) => (
          <div
            key={scenario.id}
            className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {scenario.name}
                  </h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(scenario.status)}`}>
                    {scenario.status === 'error' && <AlertCircle size={12} className="mr-1" />}
                    <span className="capitalize">{scenario.status}</span>
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{scenario.description}</p>
                <p className="text-sm text-gray-500">
                  <strong>Trigger:</strong> {scenario.trigger}
                </p>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => toggleScenario(scenario.id, scenario.status)}
                  disabled={scenario.status === 'error'}
                  className={`p-2 rounded-xl transition-colors ${
                    scenario.status === 'active'
                      ? 'text-red-600 hover:bg-red-50'
                      : scenario.status === 'paused'
                      ? 'text-green-600 hover:bg-green-50'
                      : 'text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Play size={20} />
                </button>
                <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
                  <Settings size={20} />
                </button>
              </div>
            </div>

            {/* Scenario Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Executions</p>
                <p className="font-semibold text-gray-900">
                  {scenario.executions.toLocaleString()}
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Operations</p>
                <p className="font-semibold text-gray-900">
                  {scenario.operations.toLocaleString()}
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Data Transferred</p>
                <p className="font-semibold text-gray-900">
                  {scenario.dataTransferred}
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Last Run</p>
                <div className="flex items-center space-x-1">
                  <Clock size={12} className="text-gray-400" />
                  <p className="font-semibold text-gray-900 text-sm">
                    {formatLastRun(scenario.lastRun)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};