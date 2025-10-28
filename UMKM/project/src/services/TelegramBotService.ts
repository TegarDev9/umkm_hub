// Telegram Bot Service untuk Automated Sales
interface TelegramUser {
  id: number;
  username?: string;
  firstName: string;
  lastName?: string;
  phone?: string;
}

interface TelegramMessage {
  messageId: number;
  chatId: number;
  text: string;
  user: TelegramUser;
  timestamp: Date;
}

interface BotSession {
  chatId: number;
  currentFlow: 'browse' | 'ordering' | 'payment' | 'support' | 'idle';
  cart: CartItem[];
  customerData: {
    name?: string;
    phone?: string;
    address?: string;
  };
  currentCategory?: string;
  lastActivity: Date;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
}

class TelegramBotService {
  private botToken: string;
  private apiUrl: string;
  private sessions: Map<number, BotSession> = new Map();

  constructor() {
    this.botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || 'demo-token';
    this.apiUrl = `https://api.telegram.org/bot${this.botToken}`;
  }

  // Initialize bot dengan webhook setup
  async initialize(): Promise<boolean> {
    try {
      // Set webhook untuk automated responses
      const webhookUrl = `${import.meta.env.VITE_APP_URL}/api/telegram/webhook`;
      
      const response = await fetch(`${this.apiUrl}/setWebhook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: webhookUrl,
          allowed_updates: ['message', 'callback_query', 'inline_query']
        })
      });

      if (response.ok) {
        console.log('✅ Telegram bot webhook configured');
        await this.setupBotCommands();
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('❌ Telegram bot initialization failed:', error);
      return false;
    }
  }

  // Setup bot commands
  private async setupBotCommands(): Promise<void> {
    const commands = [
      { command: 'start', description: '🚀 Mulai berbelanja' },
      { command: 'menu', description: '📋 Lihat menu lengkap' },
      { command: 'cart', description: '🛒 Lihat keranjang belanja' },
      { command: 'order', description: '📦 Buat pesanan baru' },
      { command: 'status', description: '📊 Cek status pesanan' },
      { command: 'promo', description: '🔥 Lihat promo terbaru' },
      { command: 'help', description: '❓ Bantuan dan support' },
      { command: 'contact', description: '📞 Hubungi customer service' }
    ];

    await fetch(`${this.apiUrl}/setMyCommands`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ commands })
    });
  }

  // Handle incoming message
  async handleMessage(message: TelegramMessage): Promise<void> {
    const chatId = message.chatId;
    const text = message.text.toLowerCase().trim();
    
    // Get or create session
    let session = this.sessions.get(chatId);
    if (!session) {
      session = {
        chatId,
        currentFlow: 'idle',
        cart: [],
        customerData: {},
        lastActivity: new Date()
      };
      this.sessions.set(chatId, session);
    }

    session.lastActivity = new Date();

    // Handle commands
    if (text.startsWith('/')) {
      await this.handleCommand(chatId, text, session);
    } else {
      await this.handleConversation(chatId, text, session);
    }
  }

  // Handle bot commands
  private async handleCommand(chatId: number, command: string, session: BotSession): Promise<void> {
    switch (command) {
      case '/start':
        await this.sendWelcomeMessage(chatId);
        session.currentFlow = 'browse';
        break;
        
      case '/menu':
        await this.sendMenuCatalog(chatId);
        session.currentFlow = 'ordering';
        break;
        
      case '/cart':
        await this.sendCartSummary(chatId, session);
        break;
        
      case '/order':
        if (session.cart.length === 0) {
          await this.sendMessage(chatId, '🛒 Keranjang masih kosong! Silakan pilih menu terlebih dahulu.\n\nKetik /menu untuk melihat pilihan menu.');
        } else {
          await this.startCheckoutFlow(chatId, session);
        }
        break;
        
      case '/status':
        await this.sendOrderStatus(chatId);
        break;
        
      case '/promo':
        await this.sendPromoOffers(chatId);
        break;
        
      case '/help':
        await this.sendHelpMessage(chatId);
        break;
        
      case '/contact':
        await this.sendContactInfo(chatId);
        break;
        
      default:
        await this.sendMessage(chatId, '❓ Perintah tidak dikenali. Ketik /help untuk melihat daftar perintah.');
    }
  }

  // Handle conversation flow
  private async handleConversation(chatId: number, text: string, session: BotSession): Promise<void> {
    switch (session.currentFlow) {
      case 'ordering':
        await this.handleProductSelection(chatId, text, session);
        break;
        
      case 'payment':
        await this.handlePaymentFlow(chatId, text, session);
        break;
        
      default:
        await this.handleGeneralInquiry(chatId, text, session);
    }
  }

  // Send welcome message dengan inline keyboard
  private async sendWelcomeMessage(chatId: number): Promise<void> {
    const keyboard = {
      inline_keyboard: [
        [
          { text: '📋 Lihat Menu', callback_data: 'show_menu' },
          { text: '🔥 Promo Hari Ini', callback_data: 'show_promos' }
        ],
        [
          { text: '🛒 Keranjang Saya', callback_data: 'show_cart' },
          { text: '📞 Hubungi Kami', callback_data: 'contact_us' }
        ]
      ]
    };

    await this.sendMessage(chatId, `
🎉 <b>Selamat Datang di UMKM Hub Store!</b>

Halo! Saya bot assistant yang siap membantu Anda berbelanja dengan mudah dan cepat.

🍜 <b>Menu Favorit Kami:</b>
• Gudeg Yogya Spesial - Rp 25,000
• Soto Ayam Lamongan - Rp 18,000  
• Gado-gado Jakarta - Rp 15,000
• Es Teh Manis - Rp 5,000

💡 <b>Cara Berbelanja:</b>
1️⃣ Pilih menu yang diinginkan
2️⃣ Tentukan jumlah porsi
3️⃣ Konfirmasi pesanan
4️⃣ Lakukan pembayaran
5️⃣ Pesanan siap diantar!

Silakan pilih opsi di bawah atau ketik /menu untuk mulai berbelanja! 🛒
    `, keyboard);
  }

  // Send product catalog dengan inline keyboard
  private async sendMenuCatalog(chatId: number): Promise<void> {
    const products = [
      { id: '1', name: 'Gudeg Yogya Spesial', price: 25000, description: 'Gudeg original dengan ayam dan telur', emoji: '🍛' },
      { id: '2', name: 'Soto Ayam Lamongan', price: 18000, description: 'Soto ayam kuah bening segar', emoji: '🍲' },
      { id: '3', name: 'Gado-gado Jakarta', price: 15000, description: 'Gado-gado bumbu kacang spesial', emoji: '🥗' },
      { id: '4', name: 'Es Teh Manis', price: 5000, description: 'Es teh manis segar', emoji: '🧊' }
    ];

    let menuText = '📋 <b>MENU LENGKAP</b>\n\n';
    
    const keyboard = {
      inline_keyboard: products.map(product => [
        { 
          text: `${product.emoji} ${product.name} - Rp ${product.price.toLocaleString()}`, 
          callback_data: `add_${product.id}` 
        }
      ]).concat([
        [{ text: '🛒 Lihat Keranjang', callback_data: 'show_cart' }],
        [{ text: '💳 Checkout', callback_data: 'checkout' }]
      ])
    };

    products.forEach(product => {
      menuText += `${product.emoji} <b>${product.name}</b>\n`;
      menuText += `   💰 Rp ${product.price.toLocaleString()}\n`;
      menuText += `   📝 ${product.description}\n\n`;
    });

    menuText += '👆 <i>Klik menu di atas untuk menambahkan ke keranjang</i>';

    await this.sendMessage(chatId, menuText, keyboard);
  }

  // Handle product selection dan add to cart
  private async handleProductSelection(chatId: number, callbackData: string, session: BotSession): Promise<void> {
    if (callbackData.startsWith('add_')) {
      const productId = callbackData.replace('add_', '');
      await this.addToCart(chatId, productId, session);
    } else if (callbackData === 'show_cart') {
      await this.sendCartSummary(chatId, session);
    } else if (callbackData === 'checkout') {
      await this.startCheckoutFlow(chatId, session);
    }
  }

  // Add item to cart
  private async addToCart(chatId: number, productId: string, session: BotSession): Promise<void> {
    const products = {
      '1': { name: 'Gudeg Yogya Spesial', price: 25000 },
      '2': { name: 'Soto Ayam Lamongan', price: 18000 },
      '3': { name: 'Gado-gado Jakarta', price: 15000 },
      '4': { name: 'Es Teh Manis', price: 5000 }
    };

    const product = products[productId as keyof typeof products];
    if (!product) return;

    // Check if item already in cart
    const existingItem = session.cart.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      session.cart.push({
        id: productId,
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }

    const keyboard = {
      inline_keyboard: [
        [
          { text: '➕ Tambah Lagi', callback_data: `add_${productId}` },
          { text: '➖ Kurangi', callback_data: `remove_${productId}` }
        ],
        [
          { text: '🛒 Lihat Keranjang', callback_data: 'show_cart' },
          { text: '📋 Lanjut Belanja', callback_data: 'show_menu' }
        ],
        [
          { text: '💳 Checkout Sekarang', callback_data: 'checkout' }
        ]
      ]
    };

    await this.sendMessage(chatId, `
✅ <b>${product.name}</b> ditambahkan ke keranjang!

💰 Harga: Rp ${product.price.toLocaleString()}
🔢 Jumlah di keranjang: ${existingItem ? existingItem.quantity : 1}

📦 Total item di keranjang: ${session.cart.length}
    `, keyboard);
  }

  // Send cart summary
  private async sendCartSummary(chatId: number, session: BotSession): Promise<void> {
    if (session.cart.length === 0) {
      const keyboard = {
        inline_keyboard: [
          [{ text: '📋 Lihat Menu', callback_data: 'show_menu' }]
        ]
      };
      
      await this.sendMessage(chatId, '🛒 Keranjang masih kosong!\n\nSilakan pilih menu terlebih dahulu.', keyboard);
      return;
    }

    let cartText = '🛒 <b>KERANJANG BELANJA</b>\n\n';
    let total = 0;

    session.cart.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      
      cartText += `${index + 1}. <b>${item.name}</b>\n`;
      cartText += `   💰 Rp ${item.price.toLocaleString()} x ${item.quantity}\n`;
      cartText += `   📊 Subtotal: Rp ${itemTotal.toLocaleString()}\n\n`;
    });

    const tax = Math.floor(total * 0.1);
    const grandTotal = total + tax;

    cartText += `💰 <b>RINGKASAN BIAYA:</b>\n`;
    cartText += `   Subtotal: Rp ${total.toLocaleString()}\n`;
    cartText += `   Pajak (10%): Rp ${tax.toLocaleString()}\n`;
    cartText += `   <b>TOTAL: Rp ${grandTotal.toLocaleString()}</b>\n\n`;

    const keyboard = {
      inline_keyboard: [
        [
          { text: '🗑️ Kosongkan Keranjang', callback_data: 'clear_cart' },
          { text: '📋 Lanjut Belanja', callback_data: 'show_menu' }
        ],
        [
          { text: '💳 Checkout & Bayar', callback_data: 'checkout' }
        ]
      ]
    };

    await this.sendMessage(chatId, cartText, keyboard);
  }

  // Start checkout flow
  private async startCheckoutFlow(chatId: number, session: BotSession): Promise<void> {
    if (session.cart.length === 0) {
      await this.sendMessage(chatId, '🛒 Keranjang masih kosong! Silakan pilih menu terlebih dahulu.');
      return;
    }

    session.currentFlow = 'payment';

    const keyboard = {
      inline_keyboard: [
        [
          { text: '💵 Cash on Delivery (COD)', callback_data: 'payment_cod' },
          { text: '🏦 Transfer Bank', callback_data: 'payment_bank' }
        ],
        [
          { text: '📱 QRIS/E-Wallet', callback_data: 'payment_qris' },
          { text: '💳 Credit/Debit Card', callback_data: 'payment_card' }
        ],
        [
          { text: '🔙 Kembali ke Keranjang', callback_data: 'show_cart' }
        ]
      ]
    };

    const total = session.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.floor(total * 0.1);
    const grandTotal = total + tax;

    await this.sendMessage(chatId, `
💳 <b>PILIH METODE PEMBAYARAN</b>

📦 Total Pesanan: Rp ${grandTotal.toLocaleString()}

🚚 <b>Informasi Pengiriman:</b>
• Delivery tersedia untuk radius 5km
• Estimasi waktu: 30-45 menit
• Ongkir: Rp 5,000 (COD) / Gratis (Online Payment)

Silakan pilih metode pembayaran:
    `, keyboard);
  }

  // Handle payment method selection
  async handlePaymentMethod(chatId: number, paymentMethod: string, session: BotSession): Promise<void> {
    const total = session.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.floor(total * 0.1);
    const deliveryFee = paymentMethod === 'cod' ? 5000 : 0;
    const grandTotal = total + tax + deliveryFee;

    // Generate order ID
    const orderId = `TG${Date.now().toString().slice(-6)}`;

    switch (paymentMethod) {
      case 'cod':
        await this.processCODOrder(chatId, session, orderId, grandTotal);
        break;
        
      case 'qris':
      case 'bank':
      case 'card':
        await this.generatePaymentLink(chatId, session, orderId, grandTotal, paymentMethod);
        break;
    }
  }

  // Process COD order
  private async processCODOrder(chatId: number, session: BotSession, orderId: string, total: number): Promise<void> {
    // Request customer information
    if (!session.customerData.name || !session.customerData.address) {
      const keyboard = {
        inline_keyboard: [
          [{ text: '📍 Kirim Lokasi', request_location: true }]
        ]
      };

      await this.sendMessage(chatId, `
📋 <b>KONFIRMASI PESANAN COD</b>

Order ID: <code>${orderId}</code>
💰 Total: Rp ${total.toLocaleString()}

📝 Mohon lengkapi data berikut:

1️⃣ <b>Nama Lengkap:</b>
2️⃣ <b>Nomor HP:</b>
3️⃣ <b>Alamat Lengkap:</b>

Ketik dalam format:
<code>Nama: [nama lengkap]
HP: [nomor hp]  
Alamat: [alamat lengkap]</code>

Contoh:
<code>Nama: Budi Santoso
HP: 081234567890
Alamat: Jl. Merdeka No. 123, Jakarta Selatan</code>
      `, keyboard);
      return;
    }

    // Confirm COD order
    await this.confirmOrder(chatId, session, orderId, total, 'cod');
  }

  // Generate payment link untuk online payments
  private async generatePaymentLink(chatId: number, session: BotSession, orderId: string, total: number, method: string): Promise<void> {
    try {
      // Simulate Xendit payment link generation
      const paymentUrl = `https://checkout.xendit.co/payment/${orderId}`;
      
      const keyboard = {
        inline_keyboard: [
          [{ text: '💳 Bayar Sekarang', url: paymentUrl }],
          [{ text: '📊 Cek Status Pembayaran', callback_data: `check_payment_${orderId}` }],
          [{ text: '❌ Batal', callback_data: 'cancel_order' }]
        ]
      };

      const methodNames = {
        'qris': '📱 QRIS/E-Wallet',
        'bank': '🏦 Transfer Bank',
        'card': '💳 Credit/Debit Card'
      };

      await this.sendMessage(chatId, `
💳 <b>PEMBAYARAN ${methodNames[method as keyof typeof methodNames]}</b>

📦 Order ID: <code>${orderId}</code>
💰 Total: Rp ${total.toLocaleString()}

🔗 Link pembayaran telah dibuat!

⏰ <b>Batas Waktu:</b> 15 menit
🎁 <b>Bonus:</b> Gratis ongkir untuk pembayaran online!

Klik tombol "Bayar Sekarang" di bawah untuk melanjutkan:
      `, keyboard);

      // Start payment monitoring
      this.monitorPayment(chatId, orderId, session);
      
    } catch (error) {
      await this.sendMessage(chatId, '❌ Gagal membuat link pembayaran. Silakan coba lagi atau hubungi customer service.');
    }
  }

  // Monitor payment status
  private async monitorPayment(chatId: number, orderId: string, session: BotSession): Promise<void> {
    let attempts = 0;
    const maxAttempts = 60; // 15 minutes (60 attempts * 15 seconds)

    const checkPayment = async () => {
      try {
        // Simulate payment check
        if (attempts > 20) { // Simulate successful payment after ~5 minutes
          await this.sendMessage(chatId, `
✅ <b>PEMBAYARAN BERHASIL!</b>

💳 Order ID: <code>${orderId}</code>
✅ Status: Pembayaran Dikonfirmasi
🚚 Estimasi: 30-45 menit
📱 Anda akan mendapat notifikasi saat pesanan siap

Terima kasih atas kepercayaan Anda! 🙏
          `);
          
          // Confirm order
          const total = session.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
          await this.confirmOrder(chatId, session, orderId, total, 'online');
          return;
        }

        attempts++;
        
        if (attempts < maxAttempts) {
          setTimeout(checkPayment, 15000); // Check every 15 seconds
        } else {
          await this.sendMessage(chatId, `
⏰ <b>WAKTU PEMBAYARAN HABIS</b>

💳 Order ID: <code>${orderId}</code>
❌ Status: Pembayaran Expired

Silakan buat pesanan baru dengan ketik /order
          `);
        }
      } catch (error) {
        console.error('Payment monitoring error:', error);
      }
    };

    checkPayment();
  }

  // Confirm order and trigger automation
  private async confirmOrder(chatId: number, session: BotSession, orderId: string, total: number, paymentMethod: string): Promise<void> {
    // Create order object
    const orderData = {
      id: orderId,
      platform: 'telegram',
      chatId: chatId,
      customerName: session.customerData.name || 'Telegram Customer',
      customerPhone: session.customerData.phone || `telegram_${chatId}`,
      items: session.cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        total: item.price * item.quantity
      })),
      total: total,
      paymentMethod: paymentMethod,
      status: 'confirmed',
      createdAt: new Date(),
      source: 'telegram_bot'
    };

    try {
      // Trigger n8n workflow for order processing
      await fetch('/api/integrations/n8n/telegram-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      // Send confirmation message
      await this.sendMessage(chatId, `
🎉 <b>PESANAN DIKONFIRMASI!</b>

📦 Order ID: <code>${orderId}</code>
💰 Total: Rp ${total.toLocaleString()}
💳 Payment: ${paymentMethod.toUpperCase()}
⏰ Estimasi: 30-45 menit

📱 <b>Update Status:</b>
Anda akan mendapat notifikasi otomatis untuk setiap update status pesanan.

🚚 <b>Pengiriman:</b>
Driver akan menghubungi Anda saat pesanan sudah otw.

Terima kasih telah berbelanja! 🙏
      `);

      // Clear cart after successful order
      session.cart = [];
      session.currentFlow = 'idle';

      // Send to kitchen via different chat
      await this.notifyKitchen(orderData);

    } catch (error) {
      await this.sendMessage(chatId, '❌ Gagal memproses pesanan. Silakan coba lagi atau hubungi customer service.');
    }
  }

  // Notify kitchen with order details
  private async notifyKitchen(orderData: any): Promise<void> {
    const kitchenChatId = import.meta.env.VITE_TELEGRAM_KITCHEN_CHAT_ID || 'demo-kitchen';
    
    const keyboard = {
      inline_keyboard: [
        [
          { text: '✅ Terima', callback_data: `accept_${orderData.id}` },
          { text: '❌ Tolak', callback_data: `reject_${orderData.id}` }
        ],
        [
          { text: '⏰ Set Estimasi', callback_data: `estimate_${orderData.id}` }
        ]
      ]
    };

    let kitchenText = `🔔 <b>PESANAN BARU DARI TELEGRAM!</b>\n\n`;
    kitchenText += `📦 Order ID: <code>${orderData.id}</code>\n`;
    kitchenText += `👤 Customer: ${orderData.customerName}\n`;
    kitchenText += `📞 Phone: ${orderData.customerPhone}\n`;
    kitchenText += `💳 Payment: ${orderData.paymentMethod}\n`;
    kitchenText += `💰 Total: Rp ${orderData.total.toLocaleString()}\n\n`;

    kitchenText += `📝 <b>DETAIL PESANAN:</b>\n`;
    orderData.items.forEach((item: any, index: number) => {
      kitchenText += `${index + 1}. ${item.quantity}x ${item.name}\n`;
    });

    kitchenText += `\n⏰ Order masuk: ${new Date().toLocaleString('id-ID')}`;

    await this.sendMessage(kitchenChatId, kitchenText, keyboard);
  }

  // Send basic message
  private async sendMessage(chatId: number, text: string, keyboard?: any): Promise<void> {
    try {
      const payload: any = {
        chat_id: chatId,
        text: text,
        parse_mode: 'HTML'
      };

      if (keyboard) {
        payload.reply_markup = keyboard;
      }

      const response = await fetch(`${this.apiUrl}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Telegram API error: ${response.status}`);
      }
    } catch (error) {
      console.error('Failed to send Telegram message:', error);
    }
  }

  // Handle callback queries (inline keyboard buttons)
  async handleCallbackQuery(callbackQuery: any): Promise<void> {
    const chatId = callbackQuery.message.chat.id;
    const data = callbackQuery.data;
    const session = this.sessions.get(chatId);

    if (!session) return;

    if (data.startsWith('add_') || data.startsWith('remove_')) {
      await this.handleProductSelection(chatId, data, session);
    } else if (data.startsWith('payment_')) {
      const method = data.replace('payment_', '');
      await this.handlePaymentMethod(chatId, method, session);
    } else if (data === 'show_menu') {
      await this.sendMenuCatalog(chatId);
    } else if (data === 'show_cart') {
      await this.sendCartSummary(chatId, session);
    } else if (data === 'checkout') {
      await this.startCheckoutFlow(chatId, session);
    }

    // Answer callback query to remove loading state
    await fetch(`${this.apiUrl}/answerCallbackQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        callback_query_id: callbackQuery.id,
        text: 'Processing...'
      })
    });
  }

  // Send order status
  private async sendOrderStatus(chatId: number): Promise<void> {
    // Mock order status data
    const keyboard = {
      inline_keyboard: [
        [{ text: '📋 Buat Pesanan Baru', callback_data: 'show_menu' }]
      ]
    };

    await this.sendMessage(chatId, `
📊 <b>STATUS PESANAN TERBARU</b>

📦 Order #TG123456
   ✅ Status: Sedang Disiapkan
   ⏰ Estimasi: 15 menit lagi
   🚚 Driver: Akan segera dijemput

📦 Order #TG123455  
   ✅ Status: Selesai Diantar
   ⭐ Beri rating pesanan?

Ketik /order untuk membuat pesanan baru!
    `, keyboard);
  }

  // Send promo offers
  private async sendPromoOffers(chatId: number): Promise<void> {
    const keyboard = {
      inline_keyboard: [
        [{ text: '🛒 Ambil Promo Sekarang!', callback_data: 'show_menu' }]
      ]
    };

    await this.sendMessage(chatId, `
🔥 <b>PROMO SPESIAL HARI INI!</b>

🎉 <b>Flash Sale 20% OFF</b>
   Berlaku untuk semua menu utama
   ⏰ Sampai pukul 17:00 WIB

🎁 <b>Beli 2 Gratis 1</b>
   Khusus untuk minuman
   🧊 Es Teh, Es Jeruk, Es Cappuccino

💰 <b>Gratis Ongkir</b>
   Minimal pembelian Rp 50,000
   🚚 Radius 3km dari toko

Yuk buruan order sebelum kehabisan! 🏃‍♂️
    `, keyboard);
  }

  // Send help message
  private async sendHelpMessage(chatId: number): Promise<void> {
    await this.sendMessage(chatId, `
❓ <b>BANTUAN & TUTORIAL</b>

🛒 <b>Cara Berbelanja:</b>
1️⃣ Ketik /menu untuk melihat daftar menu
2️⃣ Klik menu yang diinginkan
3️⃣ Atur jumlah porsi yang dibutuhkan
4️⃣ Ketik /cart untuk melihat keranjang
5️⃣ Ketik /order untuk checkout

💳 <b>Metode Pembayaran:</b>
• COD (Cash on Delivery)
• Transfer Bank (BCA, BNI, BRI, Mandiri)
• QRIS (Semua e-wallet)
• Credit/Debit Card

📞 <b>Customer Service:</b>
• WhatsApp: +62-xxx-xxx-xxxx
• Telegram: @umkmhub_support
• Email: support@umkmhub.com

⏰ <b>Jam Operasional:</b>
Senin-Sabtu: 08:00-20:00 WIB
Minggu: 10:00-18:00 WIB
    `);
  }

  // Send contact information
  private async sendContactInfo(chatId: number): Promise<void> {
    const keyboard = {
      inline_keyboard: [
        [{ text: '📞 Call Customer Service', url: 'tel:+62xxxxxxxxxxxxx' }],
        [{ text: '💬 WhatsApp Support', url: 'https://wa.me/62xxxxxxxxxxxxx' }],
        [{ text: '📍 Lokasi Toko', callback_data: 'show_location' }]
      ]
    };

    await this.sendMessage(chatId, `
📞 <b>HUBUNGI KAMI</b>

🏪 <b>UMKM Hub Store</b>
📍 Jl. Merdeka No. 123, Jakarta Selatan
📞 Phone: +62-21-1234567
💬 WhatsApp: +62-xxx-xxx-xxxx

⏰ <b>Jam Buka:</b>
Senin-Sabtu: 08:00-20:00 WIB
Minggu: 10:00-18:00 WIB

🚚 <b>Delivery Area:</b>
• Jakarta Selatan (Gratis ongkir)
• Jakarta Pusat (+Rp 5,000)
• Jakarta Barat (+Rp 8,000)
• Jakarta Timur (+Rp 8,000)
• Jakarta Utara (+Rp 10,000)

💬 Untuk pertanyaan khusus, silakan kontak WhatsApp kami!
    `, keyboard);
  }

  // Handle general inquiry dengan AI-like responses
  private async handleGeneralInquiry(chatId: number, text: string, session: BotSession): Promise<void> {
    const inquiryKeywords = {
      'harga': () => this.sendMenuCatalog(chatId),
      'menu': () => this.sendMenuCatalog(chatId), 
      'promo': () => this.sendPromoOffers(chatId),
      'delivery': () => this.sendContactInfo(chatId),
      'bayar': () => this.startCheckoutFlow(chatId, session),
      'buka': () => this.sendContactInfo(chatId),
      'jam': () => this.sendContactInfo(chatId)
    };

    // Check keywords dalam user input
    const foundKeyword = Object.keys(inquiryKeywords).find(keyword => 
      text.includes(keyword)
    );

    if (foundKeyword) {
      await inquiryKeywords[foundKeyword as keyof typeof inquiryKeywords]();
    } else {
      // Default response dengan helpful suggestions
      const keyboard = {
        inline_keyboard: [
          [
            { text: '📋 Lihat Menu', callback_data: 'show_menu' },
            { text: '🔥 Lihat Promo', callback_data: 'show_promos' }
          ],
          [
            { text: '📞 Customer Service', callback_data: 'contact_us' }
          ]
        ]
      };

      await this.sendMessage(chatId, `
🤖 Maaf, saya belum memahami pertanyaan Anda.

💡 <b>Mungkin Anda mencari:</b>
• /menu - Lihat daftar menu lengkap
• /promo - Cek promo hari ini  
• /cart - Lihat keranjang belanja
• /help - Panduan berbelanja

Atau pilih opsi di bawah:
      `, keyboard);
    }
  }

  // Cleanup expired sessions
  private cleanupSessions(): void {
    const now = new Date();
    const expiredTime = 30 * 60 * 1000; // 30 minutes

    for (const [chatId, session] of this.sessions.entries()) {
      if (now.getTime() - session.lastActivity.getTime() > expiredTime) {
        this.sessions.delete(chatId);
      }
    }
  }

  // Get session untuk external access
  getSession(chatId: number): BotSession | undefined {
    return this.sessions.get(chatId);
  }

  // Update session customer data
  updateCustomerData(chatId: number, data: Partial<BotSession['customerData']>): void {
    const session = this.sessions.get(chatId);
    if (session) {
      session.customerData = { ...session.customerData, ...data };
    }
  }
}

export default new TelegramBotService();