// Digital Product Service
import type { 
  DigitalProduct, 
  DigitalSubscription, 
  DigitalLicense, 
  DigitalOrder,
  DigitalProductAnalytics 
} from '../types/digitalProducts';

class DigitalProductService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  }

  // ============ Product Management ============
  async getProducts(): Promise<DigitalProduct[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/digital-products`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return this.getMockProducts();
    }
  }

  async getProduct(productId: string): Promise<DigitalProduct | null> {
    try {
      const response = await fetch(`${this.baseUrl}/api/digital-products/${productId}`);
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.error('Error fetching product:', error);
      const products = this.getMockProducts();
      return products.find(p => p.id === productId) || null;
    }
  }

  async createProduct(productData: Partial<DigitalProduct>): Promise<DigitalProduct> {
    try {
      const response = await fetch(`${this.baseUrl}/api/digital-products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      if (!response.ok) throw new Error('Failed to create product');
      return await response.json();
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  // ============ Subscription Management ============
  async createSubscription(
    productId: string, 
    userId: string, 
    paymentMethod: string
  ): Promise<DigitalSubscription> {
    try {
      // Create Xendit subscription
      const xenditResponse = await fetch(`${this.baseUrl}/api/xendit/subscriptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          userId,
          paymentMethod,
          metadata: {
            source: 'umkm-hub-digital'
          }
        })
      });

      if (!xenditResponse.ok) throw new Error('Failed to create Xendit subscription');
      const xenditData = await xenditResponse.json();

      // Create internal subscription record
      const subscription: DigitalSubscription = {
        id: `sub-${Date.now()}`,
        userId,
        productId,
        status: 'trial',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        trialEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days trial
        autoRenew: true,
        paymentMethod,
        subscriptionId: xenditData.id,
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        cancelAtPeriodEnd: false,
        nextPaymentDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        totalPaid: 0,
        createdAt: new Date()
      };

      return subscription;
    } catch (error) {
      console.error('Error creating subscription:', error);
      throw error;
    }
  }

  async getUserSubscriptions(userId: string): Promise<DigitalSubscription[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/users/${userId}/subscriptions`);
      if (!response.ok) throw new Error('Failed to fetch subscriptions');
      return await response.json();
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
      return this.getMockSubscriptions(userId);
    }
  }

  async cancelSubscription(subscriptionId: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/api/subscriptions/${subscriptionId}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      return response.ok;
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      return false;
    }
  }

  // ============ License Management ============
  async generateLicense(userId: string, productId: string): Promise<DigitalLicense> {
    const licenseKey = this.generateLicenseKey();
    
    const license: DigitalLicense = {
      id: `lic-${Date.now()}`,
      userId,
      productId,
      licenseKey,
      status: 'active',
      maxActivations: 3,
      currentActivations: 0,
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
      metadata: {},
      createdAt: new Date()
    };

    return license;
  }

  private generateLicenseKey(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const segments = [];
    
    for (let i = 0; i < 4; i++) {
      let segment = '';
      for (let j = 0; j < 4; j++) {
        segment += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      segments.push(segment);
    }
    
    return segments.join('-');
  }

  async validateLicense(licenseKey: string): Promise<DigitalLicense | null> {
    try {
      const response = await fetch(`${this.baseUrl}/api/licenses/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licenseKey })
      });
      
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.error('Error validating license:', error);
      return null;
    }
  }

  // ============ Order Processing ============
  async createDigitalOrder(orderData: Partial<DigitalOrder>): Promise<DigitalOrder> {
    const order: DigitalOrder = {
      id: `dord-${Date.now()}`,
      userId: orderData.userId || 'guest',
      customerName: orderData.customerName || '',
      customerEmail: orderData.customerEmail || '',
      customerPhone: orderData.customerPhone || '',
      items: orderData.items || [],
      subtotal: orderData.subtotal || 0,
      tax: orderData.tax || 0,
      discount: orderData.discount || 0,
      total: orderData.total || 0,
      paymentMethod: orderData.paymentMethod || 'xendit',
      paymentStatus: 'pending',
      deliveryStatus: 'pending',
      createdAt: new Date()
    };

    // Auto-deliver digital products after payment
    setTimeout(() => {
      this.deliverDigitalProducts(order);
    }, 5000); // Simulate payment processing

    return order;
  }

  private async deliverDigitalProducts(order: DigitalOrder): Promise<void> {
    console.log('🚀 Delivering digital products for order:', order.id);

    const deliveryPromises = order.items.map(async (item) => {
      const product = await this.getProduct(item.productId);
      if (!product) return;

      switch (product.type) {
        case 'subscription':
          // Create subscription
          await this.createSubscription(item.productId, order.userId, order.paymentMethod);
          break;
          
        case 'license':
          // Generate license key
          const license = await this.generateLicense(order.userId, item.productId);
          order.licenseKeys = [...(order.licenseKeys || []), license.licenseKey];
          break;
          
        case 'one-time':
          // Provide download/access URLs
          if (product.downloadUrl) {
            order.downloadUrls = [...(order.downloadUrls || []), product.downloadUrl];
          }
          if (product.accessUrl) {
            order.accessUrls = [...(order.accessUrls || []), product.accessUrl];
          }
          break;
      }
    });

    await Promise.all(deliveryPromises);

    // Send delivery notification
    await this.sendDeliveryNotification(order);
    
    // Update order status
    order.deliveryStatus = 'delivered';
    order.paymentStatus = 'paid';
  }

  private async sendDeliveryNotification(order: DigitalOrder): Promise<void> {
    // Send email with digital products
    const emailContent = this.generateDeliveryEmail(order);
    
    // Simulate email sending
    console.log('📧 Sending digital delivery email to:', order.customerEmail);
    console.log('Email content:', emailContent);

    // Send WhatsApp notification if phone provided
    if (order.customerPhone) {
      const whatsappMessage = `🎉 Digital products delivered!\n\nOrder: ${order.id}\nTotal: ${order.total.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}\n\nCheck your email for access details.`;
      
      // Integrate with WhatsApp service
      // await WhatsAppService.sendMessage(order.customerPhone, whatsappMessage);
    }
  }

  private generateDeliveryEmail(order: DigitalOrder): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Digital Product Delivery - ${order.id}</title>
      </head>
      <body>
        <h2>🎉 Your Digital Products are Ready!</h2>
        
        <p>Dear ${order.customerName},</p>
        
        <p>Thank you for your purchase! Your digital products have been delivered:</p>
        
        <div>
          <h3>Order Details:</h3>
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Total:</strong> ${order.total.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}</p>
        </div>

        ${order.licenseKeys && order.licenseKeys.length > 0 ? `
          <div>
            <h3>🔑 License Keys:</h3>
            ${order.licenseKeys.map(key => `<p><code>${key}</code></p>`).join('')}
          </div>
        ` : ''}

        ${order.downloadUrls && order.downloadUrls.length > 0 ? `
          <div>
            <h3>📥 Download Links:</h3>
            ${order.downloadUrls.map(url => `<p><a href="${url}">Download Product</a></p>`).join('')}
          </div>
        ` : ''}

        ${order.accessUrls && order.accessUrls.length > 0 ? `
          <div>
            <h3>🔗 Access Links:</h3>
            ${order.accessUrls.map(url => `<p><a href="${url}">Access Product</a></p>`).join('')}
          </div>
        ` : ''}
        
        <p>If you have any questions, please contact our support team.</p>
        
        <p>Best regards,<br>UMKM Hub Team</p>
      </body>
      </html>
    `;
  }

  // ============ Analytics ============
  async getProductAnalytics(productId: string): Promise<DigitalProductAnalytics> {
    try {
      const response = await fetch(`${this.baseUrl}/api/digital-products/${productId}/analytics`);
      if (!response.ok) throw new Error('Failed to fetch analytics');
      return await response.json();
    } catch (error) {
      console.error('Error fetching analytics:', error);
      return this.getMockAnalytics(productId);
    }
  }

  // ============ Mock Data ============
  private getMockProducts(): DigitalProduct[] {
    return [
      {
        id: 'umkm-premium',
        name: 'UMKM Hub Premium',
        description: 'Get access to advanced features including AI marketing automation, premium analytics, unlimited campaigns, and priority support.',
        shortDescription: 'Advanced UMKM management with AI automation',
        category: 'subscription',
        type: 'subscription',
        price: 99000,
        currency: 'IDR',
        billingPeriod: 'monthly',
        features: [
          'AI Marketing Automation',
          'Unlimited Social Media Campaigns',
          'Advanced Analytics Dashboard', 
          'Premium Templates',
          'Priority Customer Support',
          'Multi-location Management',
          'Advanced Inventory Tracking',
          'Custom Reports'
        ],
        benefits: [
          'Save 10+ hours per week',
          'Increase sales by 40%',
          'Automate repetitive tasks',
          'Professional business insights'
        ],
        thumbnail: 'https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=400',
        images: [
          'https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        isActive: true,
        trialDays: 7,
        accessUrl: 'https://premium.umkmhub.com',
        tags: ['premium', 'ai', 'automation', 'analytics'],
        rating: 4.8,
        reviewCount: 156,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      },
      {
        id: 'digital-marketing-course',
        name: 'Complete Digital Marketing for UMKM',
        description: 'Master digital marketing untuk UMKM dengan course lengkap yang mencakup social media marketing, content creation, paid advertising, dan analytics.',
        shortDescription: 'Complete digital marketing mastery course',
        category: 'course',
        type: 'one-time',
        price: 299000,
        currency: 'IDR',
        features: [
          '50+ Video Lessons',
          'Social Media Templates',
          'Content Calendar Templates',
          'Facebook & Instagram Ads Guide',
          'TikTok Marketing Strategies',
          'SEO for Local Business',
          'Email Marketing Templates',
          'Analytics & Reporting Tools'
        ],
        benefits: [
          'Master digital marketing in 30 days',
          'Ready-to-use templates',
          'Increase online presence',
          'Generate more leads'
        ],
        thumbnail: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400',
        images: [
          'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        isActive: true,
        downloadUrl: 'https://course.umkmhub.com/digital-marketing',
        accessUrl: 'https://learn.umkmhub.com/digital-marketing',
        tags: ['course', 'marketing', 'social-media', 'education'],
        rating: 4.9,
        reviewCount: 89,
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date()
      },
      {
        id: 'pos-software-license',
        name: 'Advanced POS Software License',
        description: 'Professional POS software license with thermal printer support, inventory management, and advanced reporting features.',
        shortDescription: 'Professional POS software with full features',
        category: 'software',
        type: 'license',
        price: 199000,
        currency: 'IDR',
        features: [
          'Thermal Printer Integration',
          'Advanced Inventory Management',
          'Multi-user Access',
          'Custom Reports',
          'Barcode Scanner Support',
          'Offline Mode',
          'Data Export/Import',
          'Customer Database'
        ],
        benefits: [
          'Professional POS system',
          '3 device activations',
          '1 year updates',
          'Technical support'
        ],
        thumbnail: 'https://images.pexels.com/photos/3184295/pexels-photo-3184295.jpeg?auto=compress&cs=tinysrgb&w=400',
        images: [
          'https://images.pexels.com/photos/3184295/pexels-photo-3184295.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        isActive: true,
        maxUsers: 3,
        downloadUrl: 'https://software.umkmhub.com/pos',
        tags: ['software', 'pos', 'license', 'professional'],
        rating: 4.7,
        reviewCount: 234,
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date()
      }
    ];
  }

  private getMockSubscriptions(userId: string): DigitalSubscription[] {
    return [
      {
        id: `sub-${userId}-1`,
        userId,
        productId: 'umkm-premium',
        status: 'active',
        startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
        autoRenew: true,
        paymentMethod: 'xendit',
        subscriptionId: 'xen_sub_123',
        currentPeriodStart: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        currentPeriodEnd: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
        cancelAtPeriodEnd: false,
        lastPaymentDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        nextPaymentDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
        totalPaid: 99000,
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
      }
    ];
  }

  private getMockAnalytics(productId: string): DigitalProductAnalytics {
    return {
      productId,
      totalSales: 145,
      totalRevenue: 14355000,
      activeSubscriptions: 89,
      cancelledSubscriptions: 12,
      trialConversions: 67,
      averageRating: 4.8,
      monthlyRecurringRevenue: 8811000,
      customerLifetimeValue: 297000,
      churnRate: 5.2,
      revenueGrowth: 23.5
    };
  }
}

export default new DigitalProductService();