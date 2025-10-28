// API Service for backend communication
import IntegrationService from './IntegrationService';

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  }

  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Voice & Campaign APIs
  async transcribeAudio(audioBlob: Blob): Promise<{ transcript: string }> {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.wav');
    
    const response = await fetch(`${this.baseUrl}/media/transcribe`, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Transcription failed');
    }
    
    return response.json();
  }

  async createCampaign(campaignData: any): Promise<any> {
    // Trigger automation workflow
    IntegrationService.processMarketingCampaign(campaignData);
    
    return this.request('/campaigns', {
      method: 'POST',
      body: JSON.stringify(campaignData),
    });
  }

  async scheduleCampaign(campaignId: string, scheduleData: any): Promise<any> {
    return this.request(`/campaigns/${campaignId}/schedule`, {
      method: 'POST',
      body: JSON.stringify(scheduleData),
    });
  }

  async publishCampaign(campaignId: string): Promise<any> {
    return this.request(`/campaigns/${campaignId}/publish`, {
      method: 'POST',
    });
  }

  // Order APIs
  async createOrder(orderData: any): Promise<any> {
    // Trigger automation workflow
    IntegrationService.processNewOrder(orderData);
    
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrder(orderId: string): Promise<any> {
    return this.request(`/orders/${orderId}`);
  }

  async confirmPayment(orderId: string, paymentData: any): Promise<any> {
    // Trigger payment confirmation workflow
    IntegrationService.processPaymentConfirmation({
      orderId,
      ...paymentData
    });
    
    return this.request(`/orders/${orderId}/confirm`, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    });
  }

  async updateOrderStatus(orderId: string, status: string): Promise<any> {
    // Trigger status update workflow
    IntegrationService.processOrderStatusUpdate({
      orderId,
      status,
      timestamp: new Date()
    });
    
    return this.request(`/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Catalog APIs
  async getCatalog(): Promise<any[]> {
    return this.request('/catalog');
  }

  async createCatalogItem(itemData: any): Promise<any> {
    return this.request('/catalog', {
      method: 'POST',
      body: JSON.stringify(itemData),
    });
  }

  async updateCatalogItem(itemId: string, itemData: any): Promise<any> {
    return this.request(`/catalog/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify(itemData),
    });
  }

  // Kitchen APIs
  async getKitchenTickets(): Promise<any[]> {
    return this.request('/kitchen/tickets');
  }

  async updateTicketStatus(ticketId: string, status: string): Promise<any> {
    return this.request(`/kitchen/tickets/${ticketId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Analytics APIs
  async getAnalytics(): Promise<any> {
    return this.request('/analytics');
  }

  // Enhanced webhook integration
  async sendToN8N(workflow: string, payload: any): Promise<any> {
    return IntegrationService.triggerN8nWorkflow(workflow, payload);
  }

  async sendTelegramMessage(message: string, chatId?: string): Promise<any> {
    return IntegrationService.sendTelegramMessage(message, chatId);
  }
  
  async sendWhatsAppMessage(phoneNumber: string, message: string): Promise<any> {
    return IntegrationService.sendWhatsAppMessage(phoneNumber, message);
  }
  
  async triggerMakeScenario(scenario: string, payload: any): Promise<any> {
    return IntegrationService.triggerMakeScenario(scenario, payload);
  }

  async syncToGoogleSheets(orderData: any): Promise<any> {
    return IntegrationService.triggerMakeScenario('sync-to-sheets', orderData);
  }
  
  // Health check for all integrations
  async checkIntegrationsHealth(): Promise<any> {
    return IntegrationService.checkIntegrationsHealth();
  }
}

export default new ApiService();