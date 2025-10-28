// WhatsApp Business Bot Service untuk Automated Sales
interface WhatsAppMessage {
  from: string;
  body: string;
  type: 'text' | 'image' | 'button' | 'list' | 'interactive';
  timestamp: number;
}

interface WhatsAppSession {
  phoneNumber: string;
  currentFlow: 'catalog' | 'ordering' | 'payment' | 'support' | 'idle';
  cart: CartItem[];
  customerData: {
    name?: string;
    address?: string;
    email?: string;
  };
  lastActivity: Date;
  orderHistory: string[];
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
}

interface QuickReply {
  id: string;
  title: string;
}

class WhatsAppBotService {
  private accessToken: string;
  private phoneNumberId: string;
  private apiUrl: string;
  private sessions: Map<string, WhatsAppSession> = new Map();

  constructor() {
    this.accessToken = import.meta.env.VITE_WHATSAPP_ACCESS_TOKEN || 'demo-token';
    this.phoneNumberId = import.meta.env.VITE_WHATSAPP_PHONE_ID || 'demo-phone';
    this.apiUrl = `https://graph.facebook.com/v18.0/${this.phoneNumberId}`;
  }

  // Initialize WhatsApp bot
  async initialize(): Promise<boolean> {
    try {
      // Set business profile
      await this.setupBusinessProfile();
      
      // Setup automated responses
      await this.setupAutomatedResponses();
      
      console.log('✅ WhatsApp Bot initialized successfully');
      return true;
    } catch (error) {
      console.error('❌ WhatsApp Bot initialization failed:', error);
      return false;
    }
  }

  // Setup business profile
  private async setupBusinessProfile(): Promise<void> {
    const profileData = {
      about: "🍜 UMKM Hub Store - Makanan Indonesia Autentik\n⏰ Buka: 08:00-20:00 WIB\n🚚 Delivery tersedia!",
      address: "Jl. Merdeka No. 123, Jakarta Selatan",
      description: "Warung makan dengan cita rasa Indonesia autentik. Order mudah via WhatsApp!",
      email: "order@umkmhub.com",
      websites: ["https://umkmhub.com"],
      vertical: "FOOD"
    };

    try {
      await fetch(`${this.apiUrl}/whatsapp_business_profile`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(profileData)
      });
    } catch (error) {
      console.log('Business profile setup failed:', error);
    }
  }

  // Setup automated responses
  private async setupAutomatedResponses(): Promise<void> {
    // Welcome message template
    const welcomeTemplate = {
      name: 'welcome_message',
      language: 'id',
      category: 'MARKETING',
      components: [
        {
          type: 'BODY',
          text: '🎉 Halo {{1}}! Selamat datang di UMKM Hub Store!\n\n🍜 Kami menyajikan makanan Indonesia autentik dengan kualitas terbaik.\n\n📋 Ketik "MENU" untuk melihat daftar lengkap\n🛒 Ketik "ORDER" untuk mulai berbelanja\n📞 Ketik "BANTUAN" jika perlu help'
        },
        {
          type: 'FOOTER',
          text: 'UMKM Hub - Makanan Indonesia Terbaik'
        }
      ]
    };

    // Order confirmation template
    const orderTemplate = {
      name: 'order_confirmation',
      language: 'id',
      category: 'UTILITY',
      components: [
        {
          type: 'BODY',
          text: '✅ Pesanan dikonfirmasi!\n\nOrder ID: {{1}}\nNama: {{2}}\nTotal: {{3}}\n\nEstimasi: 30-45 menit\nAnda akan mendapat update status otomatis.'
        }
      ]
    };

    // Register templates (in production)
    console.log('WhatsApp templates configured');
  }

  // Handle incoming message
  async handleIncomingMessage(message: WhatsAppMessage): Promise<void> {
    const phoneNumber = message.from;
    const text = message.body.toLowerCase().trim();

    // Get or create session
    let session = this.sessions.get(phoneNumber);
    if (!session) {
      session = {
        phoneNumber,
        currentFlow: 'idle',
        cart: [],
        customerData: {},
        lastActivity: new Date(),
        orderHistory: []
      };
      this.sessions.set(phoneNumber, session);
    }

    session.lastActivity = new Date();

    // Handle different message types
    if (text.includes('menu') || text.includes('daftar') || text.includes('makanan')) {
      await this.sendMenuCatalog(phoneNumber);
      session.currentFlow = 'catalog';
    } else if (text.includes('order') || text.includes('pesan') || text.includes('beli')) {
      await this.startOrderFlow(phoneNumber, session);
    } else if (text.includes('bantuan') || text.includes('help') || text.includes('customer service')) {
      await this.sendCustomerSupport(phoneNumber);
    } else if (text.includes('promo') || text.includes('diskon')) {
      await this.sendPromoOffers(phoneNumber);
    } else if (text.includes('halo') || text.includes('hai') || text.includes('hi')) {
      await this.sendWelcomeMessage(phoneNumber, message);
    } else if (session.currentFlow !== 'idle') {
      await this.handleConversationFlow(phoneNumber, text, session);
    } else {
      await this.sendDefaultResponse(phoneNumber);
    }
  }

  // Send welcome message
  private async sendWelcomeMessage(phoneNumber: string, message: WhatsAppMessage): Promise<void> {
    const welcomeText = `🎉 Halo! Selamat datang di *UMKM Hub Store!*

🍜 Kami menyajikan makanan Indonesia autentik dengan cita rasa yang luar biasa.

📋 *MENU CEPAT:*
• Ketik *"MENU"* untuk melihat daftar lengkap
• Ketik *"ORDER"* untuk mulai berbelanja  
• Ketik *"PROMO"* untuk lihat penawaran spesial
• Ketik *"BANTUAN"* jika perlu help

🎁 *PROMO HARI INI:*
Diskon 20% untuk pembelian pertama! 

Mau langsung lihat menu? 👇`;

    const buttons = [
      { id: 'show_menu', title: '📋 Lihat Menu' },
      { id: 'show_promos', title: '🔥 Lihat Promo' },
      { id: 'contact_support', title: '📞 Customer Service' }
    ];

    await this.sendInteractiveMessage(phoneNumber, welcomeText, buttons);
  }

  // Send menu catalog
  private async sendMenuCatalog(phoneNumber: string): Promise<void> {
    const menuText = `📋 *MENU LENGKAP UMKM HUB*

🍛 *MAKANAN UTAMA*
1️⃣ Gudeg Yogya Spesial - *Rp 25,000*
   _Gudeg original dengan ayam & telur_

2️⃣ Soto Ayam Lamongan - *Rp 18,000*  
   _Soto ayam kuah bening segar_

3️⃣ Gado-gado Jakarta - *Rp 15,000*
   _Gado-gado bumbu kacang spesial_

🥤 *MINUMAN*
4️⃣ Es Teh Manis - *Rp 5,000*
   _Es teh segar dengan pemanis alami_

💡 *Cara Order:*
Ketik nomor menu + jumlah porsi
Contoh: "1 x 2" untuk 2 porsi Gudeg

🛒 *Atau ketik:*
• "ORDER 1" untuk pesan item 1
• "CART" untuk lihat keranjang
• "CHECKOUT" untuk bayar`;

    const buttons = [
      { id: 'order_gudeg', title: '🍛 Order Gudeg' },
      { id: 'order_soto', title: '🍲 Order Soto' },
      { id: 'order_gado', title: '🥗 Order Gado-gado' }
    ];

    await this.sendInteractiveMessage(phoneNumber, menuText, buttons);
  }

  // Start order flow
  private async startOrderFlow(phoneNumber: string, session: WhatsAppSession): Promise<void> {
    session.currentFlow = 'ordering';

    const orderText = `🛒 *MULAI BERBELANJA*

Pilih salah satu cara untuk memesan:

1️⃣ *Quick Order*
   Ketik: "ORDER [nomor menu] [jumlah]"
   Contoh: "ORDER 1 2" (2 porsi Gudeg)

2️⃣ *Step by Step*
   Ketik nomor menu: 1, 2, 3, atau 4
   Lalu ikuti instruksi selanjutnya

3️⃣ *Voice Note*
   Kirim voice note dengan pesanan Anda
   Contoh: "Saya mau pesan 2 gudeg sama 1 es teh"

📱 Mau yang mana? Pilih sesuai kenyamanan Anda!`;

    const buttons = [
      { id: 'quick_order', title: '⚡ Quick Order' },
      { id: 'step_order', title: '📝 Step by Step' },
      { id: 'view_cart', title: '🛒 Lihat Keranjang' }
    ];

    await this.sendInteractiveMessage(phoneNumber, orderText, buttons);
  }

  // Handle conversation flow
  private async handleConversationFlow(phoneNumber: string, text: string, session: WhatsAppSession): Promise<void> {
    switch (session.currentFlow) {
      case 'ordering':
        await this.handleOrderInput(phoneNumber, text, session);
        break;
        
      case 'payment':
        await this.handlePaymentInput(phoneNumber, text, session);
        break;
        
      default:
        await this.sendDefaultResponse(phoneNumber);
    }
  }

  // Handle order input
  private async handleOrderInput(phoneNumber: string, text: string, session: WhatsAppSession): Promise<void> {
    // Parse order format: "ORDER 1 2" atau "1 x 2"
    const orderMatch = text.match(/(?:order\s*)?(\d+)(?:\s*x?\s*(\d+))?/i);
    
    if (orderMatch) {
      const menuNumber = parseInt(orderMatch[1]);
      const quantity = parseInt(orderMatch[2] || '1');

      const menuItems = {
        1: { name: 'Gudeg Yogya Spesial', price: 25000 },
        2: { name: 'Soto Ayam Lamongan', price: 18000 },
        3: { name: 'Gado-gado Jakarta', price: 15000 },
        4: { name: 'Es Teh Manis', price: 5000 }
      };

      const item = menuItems[menuNumber as keyof typeof menuItems];
      
      if (item && quantity > 0 && quantity <= 10) {
        await this.addToCart(phoneNumber, { 
          id: menuNumber.toString(), 
          ...item, 
          quantity 
        }, session);
      } else {
        await this.sendTextMessage(phoneNumber, `❌ Format tidak valid. Contoh yang benar:
        
📝 *CARA ORDER:*
• "ORDER 1 2" (2 porsi Gudeg)
• "1 x 3" (3 porsi Gudeg)
• "2" (1 porsi Soto)

🔢 Nomor menu: 1-4
🔢 Jumlah: 1-10 porsi`);
      }
    } else if (text.includes('selesai') || text.includes('checkout') || text.includes('bayar')) {
      await this.startCheckoutFlow(phoneNumber, session);
    } else {
      await this.sendTextMessage(phoneNumber, `📝 Saya belum memahami pesanan Anda.

💡 *Format yang benar:*
• "ORDER 1 2" untuk 2 porsi Gudeg
• "3 x 1" untuk 1 porsi Gado-gado
• "MENU" untuk lihat daftar lengkap

Atau ketik "BANTUAN" untuk panduan lengkap.`);
    }
  }

  // Add item to cart
  private async addToCart(phoneNumber: string, item: CartItem, session: WhatsAppSession): Promise<void> {
    const existingItem = session.cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      session.cart.push(item);
    }

    const total = session.cart.reduce((sum, cartItem) => sum + (cartItem.price * cartItem.quantity), 0);

    const confirmText = `✅ *${item.name}* ditambahkan!

🔢 Jumlah: ${item.quantity}
💰 Harga: Rp ${item.price.toLocaleString()}
📊 Subtotal: Rp ${(item.price * item.quantity).toLocaleString()}

🛒 *KERANJANG:*
📦 ${session.cart.length} jenis menu
💰 Total: Rp ${total.toLocaleString()}

📝 *Lanjut belanja?*
• Ketik nomor menu lain + jumlah
• Ketik "CART" untuk lihat keranjang lengkap  
• Ketik "CHECKOUT" untuk lanjut pembayaran`;

    const buttons = [
      { id: 'continue_shopping', title: '🛍️ Lanjut Belanja' },
      { id: 'view_cart', title: '🛒 Lihat Keranjang' },
      { id: 'checkout_now', title: '💳 Checkout' }
    ];

    await this.sendInteractiveMessage(phoneNumber, confirmText, buttons);
  }

  // Send cart summary
  private async sendCartSummary(phoneNumber: string, session: WhatsAppSession): Promise<void> {
    if (session.cart.length === 0) {
      const buttons = [{ id: 'show_menu', title: '📋 Lihat Menu' }];
      await this.sendInteractiveMessage(phoneNumber, '🛒 Keranjang masih kosong!\n\nSilakan pilih menu terlebih dahulu.', buttons);
      return;
    }

    let cartText = '🛒 *KERANJANG BELANJA*\n\n';
    let total = 0;

    session.cart.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      
      cartText += `${index + 1}️⃣ *${item.name}*\n`;
      cartText += `   💰 Rp ${item.price.toLocaleString()} x ${item.quantity}\n`;
      cartText += `   📊 Subtotal: Rp ${itemTotal.toLocaleString()}\n\n`;
    });

    const tax = Math.floor(total * 0.1);
    const grandTotal = total + tax;

    cartText += `💰 *RINGKASAN BIAYA:*\n`;
    cartText += `   Subtotal: Rp ${total.toLocaleString()}\n`;
    cartText += `   Pajak (10%): Rp ${tax.toLocaleString()}\n`;
    cartText += `   *TOTAL: Rp ${grandTotal.toLocaleString()}*\n\n`;
    cartText += `🚚 Ongkir akan ditambahkan saat checkout`;

    const buttons = [
      { id: 'edit_cart', title: '✏️ Edit Keranjang' },
      { id: 'clear_cart', title: '🗑️ Kosongkan' },
      { id: 'proceed_checkout', title: '💳 Lanjut Bayar' }
    ];

    await this.sendInteractiveMessage(phoneNumber, cartText, buttons);
  }

  // Start checkout flow
  private async startCheckoutFlow(phoneNumber: string, session: WhatsAppSession): Promise<void> {
    if (session.cart.length === 0) {
      await this.sendTextMessage(phoneNumber, '🛒 Keranjang masih kosong! Silakan pilih menu terlebih dahulu.');
      return;
    }

    session.currentFlow = 'payment';

    // Request customer information
    const infoText = `📋 *KONFIRMASI PESANAN*

Untuk menyelesaikan pesanan, mohon kirim informasi berikut:

📝 *Format:*
NAMA: [nama lengkap]
ALAMAT: [alamat lengkap dengan patokan]
HP: [nomor hp aktif]

📱 *Contoh:*
NAMA: Budi Santoso
ALAMAT: Jl. Merdeka No. 45, dekat Indomaret, Jakarta Selatan
HP: 081234567890

⚡ *Tips:* Copy format di atas dan ganti dengan data Anda untuk proses lebih cepat!`;

    await this.sendTextMessage(phoneNumber, infoText);
  }

  // Handle payment input
  private async handlePaymentInput(phoneNumber: string, text: string, session: WhatsAppSession): Promise<void> {
    // Parse customer information
    const nameMatch = text.match(/nama:\s*(.+)/i);
    const addressMatch = text.match(/alamat:\s*(.+)/i);
    const phoneMatch = text.match(/hp:\s*(.+)/i);

    if (nameMatch && addressMatch && phoneMatch) {
      session.customerData = {
        name: nameMatch[1].trim(),
        address: addressMatch[1].trim(),
      };

      await this.showPaymentOptions(phoneNumber, session);
    } else {
      await this.sendTextMessage(phoneNumber, `❌ Format belum lengkap! 

Mohon kirim dengan format:
NAMA: [nama lengkap]
ALAMAT: [alamat lengkap]  
HP: [nomor hp]

📱 Copy format di atas dan ganti dengan data Anda.`);
    }
  }

  // Show payment options
  private async showPaymentOptions(phoneNumber: string, session: WhatsAppSession): Promise<void> {
    const total = session.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.floor(total * 0.1);
    const grandTotal = total + tax;

    const orderId = `WA${Date.now().toString().slice(-6)}`;

    const paymentText = `💳 *PILIH METODE PEMBAYARAN*

📦 Order ID: *${orderId}*
👤 Nama: ${session.customerData.name}
📍 Alamat: ${session.customerData.address}
💰 Total: *Rp ${grandTotal.toLocaleString()}*

🚚 *Delivery Options:*
🏠 COD (Cash on Delivery) +Rp 5,000
💳 Online Payment (GRATIS ongkir!)

Pilih metode pembayaran:`;

    const rows = [
      {
        id: 'payment_cod',
        title: '💵 COD (Bayar di Tempat)',
        description: 'Bayar saat pesanan sampai +Rp 5K ongkir'
      },
      {
        id: 'payment_qris',
        title: '📱 QRIS/E-Wallet',
        description: 'OVO, DANA, GoPay, ShopeePay - GRATIS ongkir'
      },
      {
        id: 'payment_bank',
        title: '🏦 Transfer Bank',
        description: 'BCA, BNI, BRI, Mandiri - GRATIS ongkir'
      },
      {
        id: 'payment_card',
        title: '💳 Credit/Debit Card',
        description: 'Visa, MasterCard, JCB - GRATIS ongkir'
      }
    ];

    await this.sendListMessage(phoneNumber, paymentText, 'Pilih Payment', rows);
    
    // Store order for payment processing
    this.storeOrderForPayment(phoneNumber, orderId, session, grandTotal);
  }

  // Store order untuk payment processing
  private storeOrderForPayment(phoneNumber: string, orderId: string, session: WhatsAppSession, total: number): void {
    const orderData = {
      id: orderId,
      platform: 'whatsapp',
      phoneNumber: phoneNumber,
      customerName: session.customerData.name,
      customerAddress: session.customerData.address,
      items: session.cart,
      total: total,
      status: 'pending_payment',
      createdAt: new Date()
    };

    // Store in temporary order storage (in production, save to database)
    localStorage.setItem(`whatsapp_order_${orderId}`, JSON.stringify(orderData));
  }

  // Handle payment method selection
  async handlePaymentSelection(phoneNumber: string, paymentMethod: string, orderId: string): Promise<void> {
    const orderData = JSON.parse(localStorage.getItem(`whatsapp_order_${orderId}`) || '{}');
    
    if (!orderData.id) {
      await this.sendTextMessage(phoneNumber, '❌ Order tidak ditemukan. Silakan buat pesanan baru.');
      return;
    }

    switch (paymentMethod) {
      case 'cod':
        await this.processCODPayment(phoneNumber, orderData);
        break;
        
      default:
        await this.generatePaymentLink(phoneNumber, orderData, paymentMethod);
        break;
    }
  }

  // Process COD payment
  private async processCODPayment(phoneNumber: string, orderData: any): Promise<void> {
    // Confirm COD order
    const confirmText = `✅ *PESANAN COD DIKONFIRMASI!*

📦 Order ID: *${orderData.id}*
👤 Customer: ${orderData.customerName}
📍 Alamat: ${orderData.customerAddress}
💰 Total: *Rp ${(orderData.total + 5000).toLocaleString()}* _(+Rp 5K ongkir)_
💵 Payment: Cash on Delivery

🚚 *ESTIMASI PENGIRIMAN:*
⏰ 30-45 menit dari sekarang
📞 Driver akan call sebelum sampai

📋 *STATUS UPDATE:*
Anda akan mendapat notifikasi otomatis untuk setiap perubahan status.

Terima kasih telah mempercayai UMKM Hub! 🙏`;

    await this.sendTextMessage(phoneNumber, confirmText);

    // Trigger automation workflows
    await this.triggerOrderAutomation(orderData);

    // Clear session
    const session = this.sessions.get(phoneNumber);
    if (session) {
      session.cart = [];
      session.currentFlow = 'idle';
      session.orderHistory.push(orderData.id);
    }
  }

  // Generate payment link untuk online payment
  private async generatePaymentLink(phoneNumber: string, orderData: any, method: string): Promise<void> {
    try {
      // Generate Xendit payment link
      const paymentUrl = `https://checkout.xendit.co/payment/${orderData.id}`;
      const qrImage = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(paymentUrl)}`;

      const paymentText = `💳 *PEMBAYARAN ONLINE*

📦 Order ID: *${orderData.id}*
💰 Total: *Rp ${orderData.total.toLocaleString()}*
🎁 Bonus: *GRATIS ONGKIR!*

🔗 *Link Pembayaran:*
${paymentUrl}

⏰ *Batas Waktu:* 15 menit
📱 *QR Code:* Lihat gambar di atas

✅ Setelah bayar, pesanan otomatis diproses!`;

      // Send QR code image first
      await this.sendImageMessage(phoneNumber, qrImage, 'QR Code Pembayaran');
      
      // Then send payment text dengan action buttons
      const buttons = [
        { id: 'open_payment', title: '💳 Buka Link Bayar' },
        { id: 'check_payment', title: '🔄 Cek Status' },
        { id: 'help_payment', title: '❓ Bantuan Bayar' }
      ];

      await this.sendInteractiveMessage(phoneNumber, paymentText, buttons);

      // Start payment monitoring
      this.monitorWhatsAppPayment(phoneNumber, orderData.id);

    } catch (error) {
      await this.sendTextMessage(phoneNumber, '❌ Gagal membuat link pembayaran. Silakan coba lagi atau pilih COD.');
    }
  }

  // Monitor payment status untuk WhatsApp
  private async monitorWhatsAppPayment(phoneNumber: string, orderId: string): Promise<void> {
    let attempts = 0;
    const maxAttempts = 60; // 15 minutes

    const checkPayment = async () => {
      try {
        // Simulate payment verification
        if (attempts > 20) { // Simulate successful payment
          await this.sendTextMessage(phoneNumber, `🎉 *PEMBAYARAN BERHASIL!*

✅ Order ID: *${orderId}*
✅ Status: Pembayaran Dikonfirmasi
🚚 Estimasi: 30-45 menit
📱 Update otomatis akan dikirim

Pesanan Anda sedang diproses oleh kitchen! 👨‍🍳`);

          // Trigger order automation
          const orderData = JSON.parse(localStorage.getItem(`whatsapp_order_${orderId}`) || '{}');
          await this.triggerOrderAutomation(orderData);
          
          // Clear session
          const session = this.sessions.get(phoneNumber);
          if (session) {
            session.cart = [];
            session.currentFlow = 'idle';
            session.orderHistory.push(orderId);
          }
          
          return;
        }

        attempts++;
        
        if (attempts < maxAttempts) {
          setTimeout(checkPayment, 15000);
        } else {
          await this.sendTextMessage(phoneNumber, `⏰ *WAKTU PEMBAYARAN HABIS*

❌ Order ID: ${orderId} expired
💡 Silakan buat pesanan baru dengan ketik "ORDER"`);
        }
      } catch (error) {
        console.error('WhatsApp payment monitoring error:', error);
      }
    };

    checkPayment();
  }

  // Send promo offers
  private async sendPromoOffers(phoneNumber: string): Promise<void> {
    const promoText = `🔥 *PROMO SPESIAL HARI INI!*

🎉 *Flash Sale 20% OFF*
Berlaku untuk semua menu utama
⏰ Sampai pukul 17:00 WIB saja!

🎁 *Beli 2 Gratis 1*
Khusus untuk semua minuman
🧊 Es Teh, Es Jeruk, Es Cappuccino

💰 *Gratis Ongkir*
Minimal pembelian Rp 50,000
🚚 Berlaku untuk seluruh Jakarta

🏃‍♂️ *Buruan Order Sebelum Kehabisan!*

Ketik "ORDER" atau "MENU" untuk mulai!`;

    const buttons = [
      { id: 'order_promo', title: '🛒 Order Sekarang' },
      { id: 'show_menu', title: '📋 Lihat Menu' }
    ];

    await this.sendInteractiveMessage(phoneNumber, promoText, buttons);
  }

  // Send customer support
  private async sendCustomerSupport(phoneNumber: string): Promise<void> {
    const supportText = `📞 *CUSTOMER SUPPORT*

👋 Halo! Tim support UMKM Hub siap membantu Anda 24/7.

🤖 *Bot Assistant* (Otomatis)
• Jawab pertanyaan umum tentang menu
• Bantuan proses pemesanan  
• Cek status pesanan
• Informasi promo terbaru

👨‍💼 *Human Support* (Jam kerja)
• WhatsApp: +62-xxx-xxx-xxxx
• Telegram: @umkmhub_support
• Email: support@umkmhub.com

⏰ *Jam Support:*
Senin-Sabtu: 08:00-20:00 WIB
Minggu: 10:00-18:00 WIB

❓ *Pertanyaan yang sering ditanyakan:*
• "Berapa lama delivery?" → 30-45 menit
• "Area delivery mana saja?" → Seluruh Jakarta
• "Bisa custom pesanan?" → Bisa, tulis di notes
• "Gimana cara tracking?" → Otomatis via WhatsApp

💡 Ketik pertanyaan Anda atau pilih menu bantuan:`;

    const buttons = [
      { id: 'faq', title: '❓ FAQ' },
      { id: 'human_support', title: '👨‍💼 Live Chat' },
      { id: 'track_order', title: '📦 Track Pesanan' }
    ];

    await this.sendInteractiveMessage(phoneNumber, supportText, buttons);
  }

  // Trigger order automation workflows
  private async triggerOrderAutomation(orderData: any): Promise<void> {
    try {
      // Send to n8n workflow
      await fetch('/api/integrations/n8n/whatsapp-order', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      // Send to Make.com for Google Sheets sync
      await fetch('/api/integrations/make/order-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      // Notify kitchen via Telegram
      await this.notifyKitchen(orderData);

    } catch (error) {
      console.error('Order automation failed:', error);
    }
  }

  // Notify kitchen via Telegram
  private async notifyKitchen(orderData: any): Promise<void> {
    const kitchenMessage = `🔔 *PESANAN BARU DARI WHATSAPP!*

📦 Order ID: ${orderData.id}
👤 Customer: ${orderData.customerName}
📞 Phone: ${orderData.phoneNumber}
📍 Alamat: ${orderData.customerAddress}
💳 Payment: ${orderData.paymentMethod || 'WhatsApp'}
💰 Total: Rp ${orderData.total.toLocaleString()}

📝 *DETAIL PESANAN:*
${orderData.items.map((item: any, index: number) => 
  `${index + 1}. ${item.quantity}x ${item.name}`
).join('\n')}

⏰ Order masuk: ${new Date().toLocaleString('id-ID')}
🚀 Platform: WhatsApp Bot`;

    // Send to Telegram kitchen chat
    const telegramService = (await import('./TelegramBotService')).default;
    const kitchenChatId = import.meta.env.VITE_TELEGRAM_KITCHEN_CHAT_ID || 'demo-kitchen';
    
    await telegramService.sendMessage(kitchenChatId, kitchenMessage);
  }

  // Send basic text message
  private async sendTextMessage(phoneNumber: string, text: string): Promise<void> {
    try {
      await fetch(`${this.apiUrl}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: phoneNumber,
          type: 'text',
          text: { body: text }
        })
      });
    } catch (error) {
      console.error('Failed to send WhatsApp message:', error);
    }
  }

  // Send interactive message dengan buttons
  private async sendInteractiveMessage(phoneNumber: string, text: string, buttons: QuickReply[]): Promise<void> {
    try {
      await fetch(`${this.apiUrl}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: phoneNumber,
          type: 'interactive',
          interactive: {
            type: 'button',
            body: { text: text },
            action: {
              buttons: buttons.map(btn => ({
                type: 'reply',
                reply: {
                  id: btn.id,
                  title: btn.title
                }
              }))
            }
          }
        })
      });
    } catch (error) {
      console.error('Failed to send interactive WhatsApp message:', error);
      // Fallback to text message
      await this.sendTextMessage(phoneNumber, text);
    }
  }

  // Send list message
  private async sendListMessage(phoneNumber: string, text: string, buttonText: string, rows: any[]): Promise<void> {
    try {
      await fetch(`${this.apiUrl}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: phoneNumber,
          type: 'interactive',
          interactive: {
            type: 'list',
            body: { text: text },
            action: {
              button: buttonText,
              sections: [
                {
                  title: 'Payment Options',
                  rows: rows
                }
              ]
            }
          }
        })
      });
    } catch (error) {
      console.error('Failed to send list WhatsApp message:', error);
      await this.sendTextMessage(phoneNumber, text);
    }
  }

  // Send image message
  private async sendImageMessage(phoneNumber: string, imageUrl: string, caption?: string): Promise<void> {
    try {
      await fetch(`${this.apiUrl}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: phoneNumber,
          type: 'image',
          image: {
            link: imageUrl,
            caption: caption
          }
        })
      });
    } catch (error) {
      console.error('Failed to send WhatsApp image:', error);
    }
  }

  // Send default response
  private async sendDefaultResponse(phoneNumber: string): Promise<void> {
    const defaultText = `🤖 Halo! Saya assistant UMKM Hub.

💡 *Yang bisa saya bantu:*
• "MENU" - Lihat daftar makanan
• "ORDER" - Mulai berbelanja
• "PROMO" - Cek penawaran special
• "BANTUAN" - Customer support

📞 Atau langsung hubungi customer service kami untuk bantuan langsung!`;

    const buttons = [
      { id: 'show_menu', title: '📋 Lihat Menu' },
      { id: 'customer_service', title: '📞 CS' }
    ];

    await this.sendInteractiveMessage(phoneNumber, defaultText, buttons);
  }

  // Get session untuk external access
  getSession(phoneNumber: string): WhatsAppSession | undefined {
    return this.sessions.get(phoneNumber);
  }

  // Send order status update
  async sendOrderStatusUpdate(phoneNumber: string, orderId: string, status: string, message: string): Promise<void> {
    const statusEmojis = {
      'confirmed': '✅',
      'preparing': '👨‍🍳',
      'ready': '🎉',
      'otw': '🚚',
      'delivered': '✅'
    };

    const statusText = `${statusEmojis[status as keyof typeof statusEmojis]} *STATUS UPDATE*

📦 Order ID: *${orderId}*
📊 Status: *${message}*
⏰ Update: ${new Date().toLocaleString('id-ID')}

${status === 'delivered' ? 
  '⭐ Bagaimana makanannya? Beri rating untuk pesanan ini!' :
  '📱 Anda akan mendapat update otomatis berikutnya.'
}`;

    await this.sendTextMessage(phoneNumber, statusText);
  }
}

export default new WhatsAppBotService();