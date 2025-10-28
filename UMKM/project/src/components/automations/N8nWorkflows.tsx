import React, { useState, useEffect } from 'react';
import { Zap, Play, Pause, Settings, Activity, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import IntegrationService from '../../services/IntegrationService';

interface Workflow {
  id: string;
  name: string;
  description: string;
  trigger: string;
  status: 'active' | 'paused' | 'error';
  lastRun: Date | null;
  executions: number;
  successRate: number;
  nodes: number;
}

export const N8nWorkflows: React.FC = () => {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkflows();
  }, []);

  const fetchWorkflows = async () => {
    try {
      // Simulate API call to n8n
      const mockWorkflows: Workflow[] = [
        {
          id: 'wf-001',
          name: 'Order Processing Pipeline',
          description: 'Automatically processes new orders, sends notifications, and updates inventory',
          trigger: 'Webhook: New Order',
          status: 'active',
          lastRun: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
          executions: 1247,
          successRate: 98.2,
          nodes: 8
        },
        {
          id: 'wf-002', 
          name: 'Payment Confirmation Flow',
          description: 'Handles payment confirmations from Xendit and triggers order fulfillment',
          trigger: 'Webhook: Payment Success',
          status: 'active',
          lastRun: new Date(Date.now() - 12 * 60 * 1000), // 12 minutes ago
          executions: 3421,
          successRate: 99.7,
          nodes: 6
        },
        {
          id: 'wf-003',
          name: 'Marketing Campaign Automation',
          description: 'Schedules and publishes social media content across platforms',
          trigger: 'Schedule: Every Day 9AM',
          status: 'active',
          lastRun: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
          executions: 89,
          successRate: 94.4,
          nodes: 12
        },
        {
          id: 'wf-004',
          name: 'Customer Notification System',
          description: 'Sends SMS and WhatsApp notifications for order updates',
          trigger: 'Webhook: Order Status Change',
          status: 'active',
          lastRun: new Date(Date.now() - 8 * 60 * 1000), // 8 minutes ago
          executions: 2156,
          successRate: 96.8,
          nodes: 4
        },
        {
          id: 'wf-005',
          name: 'Inventory Low Stock Alert',
          description: 'Monitors inventory levels and sends alerts when stock is low',
          trigger: 'Schedule: Every Hour',
          status: 'paused',
          lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          executions: 156,
          successRate: 100,
          nodes: 5
        },
        {
          id: 'wf-006',
          name: 'Google Sheets Sync',
          description: 'Syncs order data to Google Sheets for reporting',
          trigger: 'Webhook: Order Created',
          status: 'error',
          lastRun: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
          executions: 892,
          successRate: 87.3,
          nodes: 3
        }
      ];

      setWorkflows(mockWorkflows);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching workflows:', error);
      setLoading(false);
    }
  };

  const toggleWorkflow = async (workflowId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'active' ? 'paused' : 'active';
      
      // Toggle workflow via integration service
      const success = await IntegrationService.triggerN8nWorkflow('toggle-workflow', {
        workflowId,
        status: newStatus
      });
      
      if (!success) {
        throw new Error('Failed to toggle workflow');
      }

      setWorkflows(prev => 
        prev.map(wf => 
          wf.id === workflowId 
            ? { ...wf, status: newStatus as 'active' | 'paused' | 'error' }
            : wf
        )
      );
    } catch (error) {
      console.error('Error toggling workflow:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle size={16} className="text-green-600" />;
      case 'paused': return <Pause size={16} className="text-yellow-600" />;
      case 'error': return <XCircle size={16} className="text-red-600" />;
      default: return <AlertTriangle size={16} className="text-gray-600" />;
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
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-gray-200 rounded-xl"></div>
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
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
            <Zap size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">n8n Workflows</h2>
            <p className="text-sm text-gray-500">Business Process Automation</p>
          </div>
        </div>
        
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
          Create Workflow
        </button>
        
        <button 
          onClick={async () => {
            const health = await IntegrationService.checkIntegrationsHealth();
            alert(`n8n Status: ${health.n8n ? '✅ Connected' : '❌ Disconnected'}`);
          }}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl font-medium transition-colors"
        >
          Check Health
        </button>
      </div>

      {/* Workflow Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Active</p>
              <p className="text-2xl font-bold text-green-700">
                {workflows.filter(w => w.status === 'active').length}
              </p>
            </div>
            <Activity size={24} className="text-green-500" />
          </div>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600 font-medium">Paused</p>
              <p className="text-2xl font-bold text-yellow-700">
                {workflows.filter(w => w.status === 'paused').length}
              </p>
            </div>
            <Pause size={24} className="text-yellow-500" />
          </div>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-600 font-medium">Errors</p>
              <p className="text-2xl font-bold text-red-700">
                {workflows.filter(w => w.status === 'error').length}
              </p>
            </div>
            <XCircle size={24} className="text-red-500" />
          </div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Runs</p>
              <p className="text-2xl font-bold text-blue-700">
                {workflows.reduce((sum, w) => sum + w.executions, 0).toLocaleString()}
              </p>
            </div>
            <Play size={24} className="text-blue-500" />
          </div>
        </div>
      </div>

      {/* Workflows List */}
      <div className="space-y-4">
        {workflows.map((workflow) => (
          <div
            key={workflow.id}
            className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {workflow.name}
                  </h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(workflow.status)}`}>
                    {getStatusIcon(workflow.status)}
                    <span className="ml-1 capitalize">{workflow.status}</span>
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{workflow.description}</p>
                <p className="text-sm text-gray-500">
                  <strong>Trigger:</strong> {workflow.trigger}
                </p>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => toggleWorkflow(workflow.id, workflow.status)}
                  disabled={workflow.status === 'error'}
                  className={`p-2 rounded-xl transition-colors ${
                    workflow.status === 'active'
                      ? 'text-red-600 hover:bg-red-50'
                      : workflow.status === 'paused'
                      ? 'text-green-600 hover:bg-green-50'
                      : 'text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {workflow.status === 'active' ? (
                    <Pause size={20} />
                  ) : (
                    <Play size={20} />
                  )}
                </button>
                <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
                  <Settings size={20} />
                </button>
              </div>
            </div>

            {/* Workflow Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Activity size={14} className="text-gray-400" />
                <span className="text-gray-600">
                  {workflow.executions.toLocaleString()} runs
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <CheckCircle size={14} className="text-green-500" />
                <span className="text-gray-600">
                  {workflow.successRate}% success
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Settings size={14} className="text-gray-400" />
                <span className="text-gray-600">
                  {workflow.nodes} nodes
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Clock size={14} className="text-gray-400" />
                <span className="text-gray-600">
                  {formatLastRun(workflow.lastRun)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};