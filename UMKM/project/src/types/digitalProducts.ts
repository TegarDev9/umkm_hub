// Digital Products Types
export interface DigitalProduct {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  category: 'subscription' | 'course' | 'software' | 'template' | 'ebook' | 'service';
  type: 'one-time' | 'subscription' | 'license';
  price: number;
  currency: string;
  billingPeriod?: 'monthly' | 'yearly' | 'weekly';
  features: string[];
  benefits: string[];
  thumbnail: string;
  images: string[];
  isActive: boolean;
  maxUsers?: number;
  trialDays?: number;
  downloadUrl?: string;
  accessUrl?: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface DigitalSubscription {
  id: string;
  userId: string;
  productId: string;
  status: 'active' | 'cancelled' | 'expired' | 'trial' | 'suspended';
  startDate: Date;
  endDate: Date;
  trialEndDate?: Date;
  autoRenew: boolean;
  paymentMethod: string;
  subscriptionId: string; // Xendit subscription ID
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  lastPaymentDate?: Date;
  nextPaymentDate?: Date;
  totalPaid: number;
  createdAt: Date;
}

export interface DigitalLicense {
  id: string;
  userId: string;
  productId: string;
  licenseKey: string;
  status: 'active' | 'expired' | 'revoked' | 'suspended';
  maxActivations: number;
  currentActivations: number;
  expiryDate?: Date;
  metadata: Record<string, any>;
  createdAt: Date;
  lastUsedAt?: Date;
}

export interface DigitalOrder {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: DigitalOrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  deliveryStatus: 'pending' | 'delivered' | 'failed';
  licenseKeys?: string[];
  accessUrls?: string[];
  downloadUrls?: string[];
  expiryDate?: Date;
  notes?: string;
  createdAt: Date;
}

export interface DigitalOrderItem {
  productId: string;
  name: string;
  type: 'one-time' | 'subscription' | 'license';
  price: number;
  quantity: number;
  billingPeriod?: string;
  trialDays?: number;
}

export interface DigitalProductAnalytics {
  productId: string;
  totalSales: number;
  totalRevenue: number;
  activeSubscriptions: number;
  cancelledSubscriptions: number;
  trialConversions: number;
  averageRating: number;
  monthlyRecurringRevenue: number;
  customerLifetimeValue: number;
  churnRate: number;
  revenueGrowth: number;
}