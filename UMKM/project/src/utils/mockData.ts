// Mock Data for Development
import type { CatalogItem, Order, KitchenTicket, Campaign, Analytics } from '../types';

export const mockCatalogItems: CatalogItem[] = [
  {
    id: '1',
    umkmId: 'warung-1',
    name: 'Gudeg Yogya Spesial',
    description: 'Gudeg original Yogyakarta dengan ayam dan telur',
    price: 25000,
    stock: 50,
    category: 'Makanan Utama',
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
    isPreOrder: true,
    leadTime: 30,
    cutoffRule: '14:00',
    isActive: true,
  },
  {
    id: '2',
    umkmId: 'warung-1',
    name: 'Soto Ayam Lamongan',
    description: 'Soto ayam kuah bening dengan risol dan kerupuk',
    price: 18000,
    stock: 30,
    category: 'Makanan Utama',
    image: 'https://images.pexels.com/photos/14737136/pexels-photo-14737136.jpeg?auto=compress&cs=tinysrgb&w=400',
    isPreOrder: true,
    leadTime: 20,
    cutoffRule: '13:30',
    isActive: true,
  },
  {
    id: '3',
    umkmId: 'warung-1',
    name: 'Gado-gado Jakarta',
    description: 'Gado-gado dengan bumbu kacang spesial dan kerupuk',
    price: 15000,
    stock: 25,
    category: 'Makanan Sehat',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    isPreOrder: false,
    leadTime: 10,
    cutoffRule: '15:00',
    isActive: true,
  },
  {
    id: '4',
    umkmId: 'warung-1',
    name: 'Es Teh Manis',
    description: 'Es teh manis segar dengan es batu',
    price: 5000,
    stock: 100,
    category: 'Minuman',
    image: 'https://images.pexels.com/photos/1528819/pexels-photo-1528819.jpeg?auto=compress&cs=tinysrgb&w=400',
    isPreOrder: false,
    leadTime: 5,
    cutoffRule: '16:00',
    isActive: true,
  },
];

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    userId: 'user-1',
    umkmId: 'warung-1',
    customerName: 'Budi Santoso',
    customerPhone: '081234567890',
    items: [
      {
        id: 'item-1',
        orderId: 'order-1',
        catalogItemId: '1',
        name: 'Gudeg Yogya Spesial',
        price: 25000,
        quantity: 2,
        notes: 'Pedas sedang',
      },
    ],
    subtotal: 50000,
    tax: 5000,
    total: 55000,
    paymentMethod: 'cod',
    status: 'pending',
    kitchenTickets: [],
    createdAt: new Date(),
  },
];

export const mockKitchenTickets: KitchenTicket[] = [
  {
    id: 'ticket-1',
    orderId: 'order-1',
    station: 'Dapur Utama',
    items: mockOrders[0].items,
    priority: 1,
    notes: 'Order untuk pickup jam 17:00',
    status: 'pending',
    estimatedTime: 30,
  },
];

export const mockCampaigns: Campaign[] = [
  {
    id: 'campaign-1',
    ownerId: 'user-1',
    title: 'Promo Gudeg Spesial Hari Ini',
    transcript: 'Halo semua, hari ini kita ada promo spesial gudeg Yogya dengan harga diskon 20 persen',
    caption: '🔥 PROMO SPESIAL HARI INI! 🔥\n\nGudeg Yogya Spesial dengan diskon 20%!\nRasa autentik langsung dari Yogyakarta 😍\n\nYuk buruan order sebelum kehabisan!',
    hashtags: ['#gudeg', '#promo', '#yogyakarta', '#makananenak', '#umkm', '#viral', '#fyp'],
    platforms: ['tiktok', 'instagram'],
    schedules: [],
    status: 'draft',
    createdAt: new Date(),
  },
];

export const mockAnalytics: Analytics = {
  revenue: {
    daily: 450000,
    weekly: 2800000,
    monthly: 12500000,
  },
  orders: {
    total: 156,
    completed: 142,
    conversionRate: 91.0,
  },
  socialMedia: [
    { platform: 'TikTok', posts: 24, engagement: 15.8 },
    { platform: 'Instagram', posts: 18, engagement: 12.4 },
    { platform: 'YouTube', posts: 6, engagement: 8.2 },
  ],
  popularItems: [
    { itemId: '1', name: 'Gudeg Yogya Spesial', orders: 45, revenue: 1125000 },
    { itemId: '2', name: 'Soto Ayam Lamongan', orders: 38, revenue: 684000 },
    { itemId: '3', name: 'Gado-gado Jakarta', orders: 32, revenue: 480000 },
  ],
};