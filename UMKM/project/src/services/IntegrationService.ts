// Enhanced Integration Service for n8n.io and Make.com
interface WebhookConfig {
  url: string;
  secret?: string;
  headers?: Record<string, string>;
  method: 'POST' | 'GET' | 'PUT' | 'PATCH';
}

interface N8nWorkflowConfig {
  workflowId: string;
  webhookUrl: string;
  apiKey?: string;
  baseUrl: string;
}

interface MakeScenarioConfig {
  scenarioId: string;
  webhookUrl: string;
  apiKey?: string;
  baseUrl: string;
}

interface TelegramConfig {
  botToken: string;
  chatId: string;
  apiUrl: string;
}

interface WhatsAppConfig {
  phoneNumberId: string;
  accessToken: string;
  apiUrl: string;
}

export class IntegrationService {
  private n8nConfig: N8nWorkflowConfig;
  private makeConfig: MakeScenarioConfig;
  private telegramConfig: TelegramConfig;
  private whatsappConfig: WhatsAppConfig;

  constructor() {
    this.n8nConfig = {
      workflowId: import.meta.env.VITE_N8N_WORKFLOW_ID || 'demo-workflow',
      webhookUrl: import.meta.env.VITE_N8N_WEBHOOK_URL || 'https://n8n.umkmhub.com/webhook',
      apiKey: import.meta.env.VITE_N8N_API_KEY,
      baseUrl: import.meta.env.VITE_N8N_BASE_URL || 'https://n8n.umkmhub.com'
    };

    this.makeConfig = {
      scenarioId: import.meta.env.VITE_MAKE_SCENARIO_ID || 'demo-scenario',
      webhookUrl: import.meta.env.VITE_MAKE_WEBHOOK_URL || 'https://hook.eu2.make.com/webhook',
      apiKey: import.meta.env.VITE_MAKE_API_KEY,
      baseUrl: import.meta.env.VITE_MAKE_BASE_URL || 'https://eu2.make.com'
    };

    this.telegramConfig = {
      botToken: import.meta.env.VITE_TELEGRAM_BOT_TOKEN || 'demo-token',
      chatId: import.meta.env.VITE_TELEGRAM_CHAT_ID || 'demo-chat',
      apiUrl: 'https://api.telegram.org'
    };

    this.whatsappConfig = {
      phoneNumberId: import.meta.env.VITE_WHATSAPP_PHONE_ID || 'demo-phone',
      accessToken: import.meta.env.VITE_WHATSAPP_ACCESS_TOKEN || 'demo-token',
      apiUrl: 'https://graph.facebook.com/v18.0'
    };
  }

  // ============ n8n.io Integration ============
  async triggerN8nWorkflow(workflowName: string, data: any): Promise<boolean> {
    try {
      const webhookUrl = `${this.n8nConfig.webhookUrl}/${workflowName}`;
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': this.n8nConfig.apiKey ? `Bearer ${this.n8nConfig.apiKey}` : '',
          'X-N8N-Workflow': workflowName
        },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          source: 'umkm-hub',
          workflow: workflowName,
          data: data
        })
      });

      if (!response.ok) {
        throw new Error(`n8n webhook failed: ${response.status}`);
      }

      const result = await response.json();
      console.log(`✅ n8n workflow "${workflowName}" triggered successfully:`, result);
      return true;

    } catch (error) {
      console.error(`❌ n8n workflow "${workflowName}" failed:`, error);
      // Fallback to local processing if n8n fails
      await this.fallbackProcessing(workflowName, data);
      return false;
    }
  }

  async getN8nWorkflowStatus(workflowId: string): Promise<any> {
    try {
      const response = await fetch(`${this.n8nConfig.baseUrl}/api/v1/workflows/${workflowId}`, {
        headers: {
          'Authorization': `Bearer ${this.n8nConfig.apiKey}`
        }
      });

      return await response.json();
    } catch (error) {
      console.error('Failed to get n8n workflow status:', error);
      return { status: 'unknown', active: false };
    }
  }

  // ============ Make.com Integration ============
  async triggerMakeScenario(scenarioName: string, data: any): Promise<boolean> {
    try {
      const webhookUrl = `${this.makeConfig.webhookUrl}/${scenarioName}`;
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Make-Scenario': scenarioName,
          'User-Agent': 'UMKM-Hub/1.0'
        },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          source: 'umkm-hub',
          scenario: scenarioName,
          payload: data
        })
      });

      if (!response.ok) {
        throw new Error(`Make.com webhook failed: ${response.status}`);
      }

      const result = await response.json();
      console.log(`✅ Make scenario "${scenarioName}" triggered successfully:`, result);
      return true;

    } catch (error) {
      console.error(`❌ Make scenario "${scenarioName}" failed:`, error);
      return false;
    }
  }

  // ============ Telegram Integration ============
  async sendTelegramMessage(message: string, chatId?: string, parseMode: 'HTML' | 'Markdown' = 'HTML'): Promise<boolean> {
    try {
      const targetChatId = chatId || this.telegramConfig.chatId;
      const url = `${this.telegramConfig.apiUrl}/bot${this.telegramConfig.botToken}/sendMessage`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: targetChatId,
          text: message,
          parse_mode: parseMode,
          disable_web_page_preview: false
        })
      });

      if (!response.ok) {
        throw new Error(`Telegram API failed: ${response.status}`);
      }

      const result = await response.json();
      console.log('✅ Telegram message sent successfully:', result);
      return true;

    } catch (error) {
      console.error('❌ Telegram message failed:', error);
      // Trigger n8n fallback
      await this.triggerN8nWorkflow('telegram-fallback', { message, error: error.message });
      return false;
    }
  }

  async sendTelegramPhoto(photoUrl: string, caption: string, chatId?: string): Promise<boolean> {
    try {
      const targetChatId = chatId || this.telegramConfig.chatId;
      const url = `${this.telegramConfig.apiUrl}/bot${this.telegramConfig.botToken}/sendPhoto`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: targetChatId,
          photo: photoUrl,
          caption: caption,
          parse_mode: 'HTML'
        })
      });

      return response.ok;
    } catch (error) {
      console.error('❌ Telegram photo failed:', error);
      return false;
    }
  }

  // ============ WhatsApp Integration ============
  async sendWhatsAppMessage(phoneNumber: string, message: string): Promise<boolean> {
    try {
      const url = `${this.whatsappConfig.apiUrl}/${this.whatsappConfig.phoneNumberId}/messages`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.whatsappConfig.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: phoneNumber,
          type: 'text',
          text: {
            body: message
          }
        })
      });

      if (!response.ok) {
        throw new Error(`WhatsApp API failed: ${response.status}`);
      }

      const result = await response.json();
      console.log('✅ WhatsApp message sent successfully:', result);
      return true;

    } catch (error) {
      console.error('❌ WhatsApp message failed:', error);
      // Trigger Make.com fallback
      await this.triggerMakeScenario('whatsapp-fallback', { phoneNumber, message, error: error.message });
      return false;
    }
  }

  async sendWhatsAppTemplate(phoneNumber: string, templateName: string, parameters: any[]): Promise<boolean> {
    try {
      const url = `${this.whatsappConfig.apiUrl}/${this.whatsappConfig.phoneNumberId}/messages`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.whatsappConfig.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: phoneNumber,
          type: 'template',
          template: {
            name: templateName,
            language: {
              code: 'id'
            },
            components: [
              {
                type: 'body',
                parameters: parameters.map(param => ({
                  type: 'text',
                  text: param
                }))
              }
            ]
          }
        })
      });

      return response.ok;
    } catch (error) {
      console.error('❌ WhatsApp template failed:', error);
      return false;
    }
  }

  // ============ Combined Workflows ============
  async processNewOrder(orderData: any): Promise<void> {
    console.log('🔄 Processing new order through automation workflows...');

    // Step 1: Trigger n8n order processing workflow
    await this.triggerN8nWorkflow('process-new-order', {
      orderId: orderData.id,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      items: orderData.items,
      total: orderData.total,
      paymentMethod: orderData.paymentMethod
    });

    // Step 2: Send Telegram notification to kitchen
    await this.sendTelegramMessage(`
🔔 <b>Pesanan Baru!</b>

📋 Order ID: <code>${orderData.id}</code>
👤 Customer: ${orderData.customerName}
📞 Phone: ${orderData.customerPhone}
💰 Total: Rp ${orderData.total.toLocaleString('id-ID')}
💳 Payment: ${orderData.paymentMethod}

📝 <b>Items:</b>
${orderData.items.map(item => `• ${item.quantity}x ${item.name}`).join('\n')}

⏰ Waktu: ${new Date().toLocaleString('id-ID')}
    `);

    // Step 3: Trigger Make.com scenario for Google Sheets sync
    await this.triggerMakeScenario('sync-order-to-sheets', orderData);

    // Step 4: Send WhatsApp confirmation to customer
    if (orderData.customerPhone) {
      await this.sendWhatsAppTemplate(
        orderData.customerPhone,
        'order_confirmation',
        [orderData.customerName, orderData.id, orderData.total.toLocaleString('id-ID')]
      );
    }
  }

  async processPaymentConfirmation(paymentData: any): Promise<void> {
    console.log('💳 Processing payment confirmation...');

    // Step 1: n8n payment processing
    await this.triggerN8nWorkflow('process-payment-confirmation', paymentData);

    // Step 2: Telegram notification
    await this.sendTelegramMessage(`
✅ <b>Pembayaran Dikonfirmasi!</b>

💳 Payment ID: <code>${paymentData.paymentId}</code>
📋 Order ID: <code>${paymentData.orderId}</code>
💰 Amount: Rp ${paymentData.amount.toLocaleString('id-ID')}
🏦 Method: ${paymentData.method}

⏰ Confirmed at: ${new Date().toLocaleString('id-ID')}
    `);

    // Step 3: WhatsApp payment confirmation
    if (paymentData.customerPhone) {
      await this.sendWhatsAppMessage(
        paymentData.customerPhone,
        `Terima kasih! Pembayaran untuk order #${paymentData.orderId} sebesar Rp ${paymentData.amount.toLocaleString('id-ID')} telah dikonfirmasi. Pesanan Anda sedang diproses. 🎉`
      );
    }
  }

  async processMarketingCampaign(campaignData: any): Promise<void> {
    console.log('📢 Processing marketing campaign...');

    // Step 1: n8n content generation workflow
    await this.triggerN8nWorkflow('generate-social-content', {
      campaignId: campaignData.id,
      transcript: campaignData.transcript,
      platforms: campaignData.platforms,
      hashtags: campaignData.hashtags
    });

    // Step 2: Make.com scenario for multi-platform publishing
    await this.triggerMakeScenario('publish-social-content', campaignData);

    // Step 3: Telegram notification to marketing team
    await this.sendTelegramMessage(`
📢 <b>Campaign Published!</b>

🎯 Campaign: ${campaignData.title}
📱 Platforms: ${campaignData.platforms.join(', ')}
🏷️ Hashtags: ${campaignData.hashtags.join(' ')}

📊 Status: Published
⏰ Time: ${new Date().toLocaleString('id-ID')}
    `);
  }

  async processOrderStatusUpdate(statusData: any): Promise<void> {
    console.log('📊 Processing order status update...');

    // Step 1: n8n status update workflow
    await this.triggerN8nWorkflow('update-order-status', statusData);

    // Step 2: Customer notification via WhatsApp
    const statusMessages = {
      'confirmed': 'Pesanan Anda telah dikonfirmasi dan sedang diproses! 🔄',
      'preparing': 'Chef sedang menyiapkan pesanan Anda dengan sepenuh hati! 👨‍🍳',
      'ready': 'Pesanan Anda sudah siap untuk diambil! Silakan datang ke lokasi. 🎉',
      'completed': 'Terima kasih! Pesanan telah selesai. Semoga Anda puas! ⭐'
    };

    if (statusData.customerPhone && statusMessages[statusData.status]) {
      await this.sendWhatsAppMessage(
        statusData.customerPhone,
        `Order #${statusData.orderId}: ${statusMessages[statusData.status]}`
      );
    }
  }

  // ============ Fallback Processing ============
  private async fallbackProcessing(workflowName: string, data: any): Promise<void> {
    console.log(`🔄 Running fallback processing for ${workflowName}...`);

    switch (workflowName) {
      case 'process-new-order':
        // Local order processing fallback
        console.log('📝 Processing order locally:', data.orderId);
        break;
      case 'process-payment-confirmation':
        // Local payment processing fallback
        console.log('💳 Processing payment locally:', data.paymentId);
        break;
      case 'generate-social-content':
        // Local content generation fallback
        console.log('📱 Processing campaign locally:', data.campaignId);
        break;
    }
  }

  // ============ Health Check ============
  async checkIntegrationsHealth(): Promise<{
    n8n: boolean;
    make: boolean;
    telegram: boolean;
    whatsapp: boolean;
  }> {
    const results = {
      n8n: false,
      make: false,
      telegram: false,
      whatsapp: false
    };

    try {
      // Check n8n health
      const n8nResponse = await fetch(`${this.n8nConfig.baseUrl}/healthz`);
      results.n8n = n8nResponse.ok;
    } catch {
      results.n8n = false;
    }

    try {
      // Check Make.com health
      const makeResponse = await fetch(`${this.makeConfig.baseUrl}/api/v2/scenarios`);
      results.make = makeResponse.status !== 404;
    } catch {
      results.make = false;
    }

    try {
      // Check Telegram health
      const telegramResponse = await fetch(`${this.telegramConfig.apiUrl}/bot${this.telegramConfig.botToken}/getMe`);
      results.telegram = telegramResponse.ok;
    } catch {
      results.telegram = false;
    }

    try {
      // Check WhatsApp health (simplified)
      results.whatsapp = !!this.whatsappConfig.accessToken && !!this.whatsappConfig.phoneNumberId;
    } catch {
      results.whatsapp = false;
    }

    return results;
  }
}

export default new IntegrationService();