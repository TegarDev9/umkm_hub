// Core Types for UMKM Application
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'owner' | 'kasir' | 'dapur';
  umkmId?: string;
}

export interface UMKMProfile {
  id: string;
  name: string;
  description: string;
  address: string;
  phone: string;
  socialAccounts: SocialAccount[];
  settings: {
    cutoffTime: string;
    leadTime: number;
    telegramBotToken?: string;
    n8nWebhookUrl?: string;
  };
}

export interface CatalogItem {
  id: string;
  umkmId: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  image?: string;
  isPreOrder: boolean;
  leadTime: number;
  cutoffRule: string;
  isActive: boolean;
}

export interface Campaign {
  id: string;
  ownerId: string;
  title: string;
  transcript?: string;
  caption: string;
  hashtags: string[];
  platforms: ('tiktok' | 'instagram' | 'youtube')[];
  schedules: Schedule[];
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  mediaAsset?: MediaAsset;
  createdAt: Date;
}

export interface MediaAsset {
  id: string;
  campaignId: string;
  type: 'audio' | 'video';
  url: string;
  duration: number;
  language: 'id';
  size: number;
}

export interface Schedule {
  id: string;
  campaignId: string;
  platform: 'tiktok' | 'instagram' | 'youtube';
  scheduledAt: Date;
  status: 'pending' | 'published' | 'failed';
  postId?: string;
}

export interface Order {
  id: string;
  userId: string;
  umkmId: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: 'cod' | 'transfer' | 'ewallet';
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  cutoffAppliedAt?: Date;
  sheetRowId?: number;
  receiptUrl?: string;
  kitchenTickets: KitchenTicket[];
  createdAt: Date;
}

export interface OrderItem {
  id: string;
  orderId: string;
  catalogItemId: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
}

export interface KitchenTicket {
  id: string;
  orderId: string;
  station: string;
  items: OrderItem[];
  priority: number;
  notes?: string;
  status: 'pending' | 'preparing' | 'ready';
  estimatedTime?: number;
  notifiedAt?: Date;
}

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  method: 'cod' | 'transfer' | 'ewallet';
  status: 'pending' | 'confirmed' | 'failed';
  confirmationCode?: string;
  paidAt?: Date;
}

export interface SocialAccount {
  platform: 'tiktok' | 'instagram' | 'youtube';
  username: string;
  accessToken?: string;
  isActive: boolean;
}

export interface Analytics {
  revenue: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  orders: {
    total: number;
    completed: number;
    conversionRate: number;
  };
  socialMedia: {
    platform: string;
    posts: number;
    engagement: number;
  }[];
  popularItems: {
    itemId: string;
    name: string;
    orders: number;
    revenue: number;
  }[];
}

export interface VoiceRecording {
  id: string;
  blob: Blob;
  duration: number;
  transcript?: string;
  language: 'id';
}

export interface N8NWebhook {
  endpoint: string;
  event: string;
  payload: any;
}

export interface TelegramMessage {
  chatId: string;
  message: string;
  parseMode?: 'HTML' | 'Markdown';
  replyMarkup?: any;
}