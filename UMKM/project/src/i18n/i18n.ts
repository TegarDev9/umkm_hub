import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Language resources
const resources = {
  id: {
    translation: {
      // Navigation
      dashboard: 'Dashboard',
      campaigns: 'Kampanye',
      orders: 'Pesanan',
      kitchen: 'Dapur',
      analytics: 'Analitik',
      customers: 'Pelanggan',
      inventory: 'Inventori',
      pos: 'Sistem POS',
      printer: 'Printer Thermal',
      integrations: 'Integrasi',
      botSales: 'Bot Penjualan',
      digitalProducts: 'Produk Digital',
      subscriptions: 'Berlangganan',
      settings: 'Pengaturan',
      
      // Common words
      welcome: 'Selamat Datang',
      hello: 'Halo',
      save: 'Simpan',
      cancel: 'Batal',
      delete: 'Hapus',
      edit: 'Edit',
      add: 'Tambah',
      remove: 'Hapus',
      search: 'Cari',
      filter: 'Filter',
      export: 'Ekspor',
      import: 'Impor',
      loading: 'Memuat...',
      success: 'Berhasil',
      error: 'Kesalahan',
      warning: 'Peringatan',
      info: 'Informasi',
      
      // Business terms
      revenue: 'Pendapatan',
      profit: 'Keuntungan',
      sales: 'Penjualan',
      customer: 'Pelanggan',
      order: 'Pesanan',
      product: 'Produk',
      price: 'Harga',
      quantity: 'Jumlah',
      total: 'Total',
      subtotal: 'Subtotal',
      tax: 'Pajak',
      discount: 'Diskon',
      
      // Order status
      pending: 'Tertunda',
      confirmed: 'Dikonfirmasi',
      preparing: 'Sedang Disiapkan',
      ready: 'Siap',
      completed: 'Selesai',
      cancelled: 'Dibatalkan',
      
      // Payment
      payment: 'Pembayaran',
      cash: 'Tunai',
      card: 'Kartu',
      transfer: 'Transfer',
      ewallet: 'Dompet Digital',
      
      // Time
      today: 'Hari Ini',
      yesterday: 'Kemarin',
      thisWeek: 'Minggu Ini',
      thisMonth: 'Bulan Ini',
      
      // Marketing
      campaign: 'Kampanye',
      promotion: 'Promosi',
      hashtag: 'Tagar',
      socialMedia: 'Media Sosial',
      
      // Kitchen
      kitchen: 'Dapur',
      cook: 'Masak',
      chef: 'Koki',
      recipe: 'Resep',
      
      // Digital products
      subscription: 'Berlangganan',
      license: 'Lisensi',
      course: 'Kursus',
      download: 'Unduh',
      premium: 'Premium',
      
      // Bot messages
      welcomeBot: 'Selamat datang! Saya siap membantu Anda berbelanja.',
      menuBot: 'Berikut adalah menu kami:',
      orderBot: 'Silakan pilih item yang ingin Anda pesan.',
      thankYouBot: 'Terima kasih atas pesanan Anda!'
    }
  },
  en: {
    translation: {
      // Navigation
      dashboard: 'Dashboard',
      campaigns: 'Campaigns',
      orders: 'Orders',
      kitchen: 'Kitchen',
      analytics: 'Analytics',
      customers: 'Customers',
      inventory: 'Inventory',
      pos: 'POS System',
      printer: 'Thermal Printer',
      integrations: 'Integrations',
      botSales: 'Bot Sales',
      digitalProducts: 'Digital Products',
      subscriptions: 'Subscriptions',
      settings: 'Settings',
      
      // Common words
      welcome: 'Welcome',
      hello: 'Hello',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      remove: 'Remove',
      search: 'Search',
      filter: 'Filter',
      export: 'Export',
      import: 'Import',
      loading: 'Loading...',
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      info: 'Information',
      
      // Business terms
      revenue: 'Revenue',
      profit: 'Profit',
      sales: 'Sales',
      customer: 'Customer',
      order: 'Order',
      product: 'Product',
      price: 'Price',
      quantity: 'Quantity',
      total: 'Total',
      subtotal: 'Subtotal',
      tax: 'Tax',
      discount: 'Discount',
      
      // Order status
      pending: 'Pending',
      confirmed: 'Confirmed',
      preparing: 'Preparing',
      ready: 'Ready',
      completed: 'Completed',
      cancelled: 'Cancelled',
      
      // Payment
      payment: 'Payment',
      cash: 'Cash',
      card: 'Card',
      transfer: 'Transfer',
      ewallet: 'E-Wallet',
      
      // Time
      today: 'Today',
      yesterday: 'Yesterday',
      thisWeek: 'This Week',
      thisMonth: 'This Month',
      
      // Marketing
      campaign: 'Campaign',
      promotion: 'Promotion',
      hashtag: 'Hashtag',
      socialMedia: 'Social Media',
      
      // Kitchen
      kitchen: 'Kitchen',
      cook: 'Cook',
      chef: 'Chef',
      recipe: 'Recipe',
      
      // Digital products
      subscription: 'Subscription',
      license: 'License',
      course: 'Course',
      download: 'Download',
      premium: 'Premium',
      
      // Bot messages
      welcomeBot: 'Welcome! I\'m ready to help you shop.',
      menuBot: 'Here is our menu:',
      orderBot: 'Please select items you want to order.',
      thankYouBot: 'Thank you for your order!'
    }
  },
  zh: {
    translation: {
      // Navigation
      dashboard: '仪表板',
      campaigns: '营销活动',
      orders: '订单',
      kitchen: '厨房',
      analytics: '分析',
      customers: '客户',
      inventory: '库存',
      pos: '收银系统',
      printer: '热敏打印机',
      integrations: '集成',
      botSales: '机器人销售',
      digitalProducts: '数字产品',
      subscriptions: '订阅',
      settings: '设置',
      
      // Common words
      welcome: '欢迎',
      hello: '您好',
      save: '保存',
      cancel: '取消',
      delete: '删除',
      edit: '编辑',
      add: '添加',
      remove: '移除',
      search: '搜索',
      filter: '筛选',
      export: '导出',
      import: '导入',
      loading: '加载中...',
      success: '成功',
      error: '错误',
      warning: '警告',
      info: '信息',
      
      // Business terms
      revenue: '收入',
      profit: '利润',
      sales: '销售',
      customer: '客户',
      order: '订单',
      product: '产品',
      price: '价格',
      quantity: '数量',
      total: '总计',
      subtotal: '小计',
      tax: '税费',
      discount: '折扣',
      
      // Bot messages
      welcomeBot: '欢迎！我准备好帮助您购物。',
      menuBot: '这是我们的菜单：',
      orderBot: '请选择您想要订购的商品。',
      thankYouBot: '感谢您的订单！'
    }
  },
  ja: {
    translation: {
      // Navigation
      dashboard: 'ダッシュボード',
      campaigns: 'キャンペーン',
      orders: '注文',
      kitchen: 'キッチン',
      analytics: '分析',
      customers: '顧客',
      inventory: '在庫',
      pos: 'POSシステム',
      printer: 'サーマルプリンター',
      integrations: '統合',
      botSales: 'ボット販売',
      digitalProducts: 'デジタル製品',
      subscriptions: 'サブスクリプション',
      settings: '設定',
      
      // Common words
      welcome: 'ようこそ',
      hello: 'こんにちは',
      save: '保存',
      cancel: 'キャンセル',
      delete: '削除',
      edit: '編集',
      add: '追加',
      remove: '削除',
      search: '検索',
      filter: 'フィルター',
      loading: '読み込み中...',
      success: '成功',
      error: 'エラー',
      
      // Bot messages
      welcomeBot: 'いらっしゃいませ！お買い物のお手伝いをいたします。',
      menuBot: 'こちらが私たちのメニューです：',
      orderBot: '注文したい商品を選択してください。',
      thankYouBot: 'ご注文ありがとうございます！'
    }
  },
  ko: {
    translation: {
      // Navigation
      dashboard: '대시보드',
      campaigns: '캠페인',
      orders: '주문',
      kitchen: '주방',
      analytics: '분석',
      customers: '고객',
      inventory: '재고',
      pos: 'POS 시스템',
      printer: '열전사 프린터',
      integrations: '통합',
      botSales: '봇 판매',
      digitalProducts: '디지털 제품',
      subscriptions: '구독',
      settings: '설정',
      
      // Common words
      welcome: '환영합니다',
      hello: '안녕하세요',
      save: '저장',
      cancel: '취소',
      delete: '삭제',
      edit: '편집',
      add: '추가',
      loading: '로딩 중...',
      
      // Bot messages
      welcomeBot: '환영합니다! 쇼핑을 도와드리겠습니다.',
      menuBot: '저희 메뉴입니다:',
      orderBot: '주문하실 상품을 선택해주세요.',
      thankYouBot: '주문해주셔서 감사합니다!'
    }
  },
  es: {
    translation: {
      // Navigation
      dashboard: 'Panel',
      campaigns: 'Campañas',
      orders: 'Pedidos',
      kitchen: 'Cocina',
      analytics: 'Análisis',
      customers: 'Clientes',
      inventory: 'Inventario',
      pos: 'Sistema POS',
      printer: 'Impresora Térmica',
      integrations: 'Integraciones',
      botSales: 'Ventas Bot',
      digitalProducts: 'Productos Digitales',
      subscriptions: 'Suscripciones',
      settings: 'Configuración',
      
      // Common words
      welcome: 'Bienvenido',
      hello: 'Hola',
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      edit: 'Editar',
      add: 'Agregar',
      loading: 'Cargando...',
      
      // Bot messages
      welcomeBot: '¡Bienvenido! Estoy listo para ayudarte a comprar.',
      menuBot: 'Aquí está nuestro menú:',
      orderBot: 'Por favor selecciona los artículos que quieres ordenar.',
      thankYouBot: '¡Gracias por tu pedido!'
    }
  },
  fr: {
    translation: {
      // Navigation
      dashboard: 'Tableau de Bord',
      campaigns: 'Campagnes',
      orders: 'Commandes',
      kitchen: 'Cuisine',
      analytics: 'Analyses',
      customers: 'Clients',
      inventory: 'Inventaire',
      pos: 'Système POS',
      printer: 'Imprimante Thermique',
      integrations: 'Intégrations',
      botSales: 'Ventes Bot',
      digitalProducts: 'Produits Numériques',
      subscriptions: 'Abonnements',
      settings: 'Paramètres',
      
      // Common words
      welcome: 'Bienvenue',
      hello: 'Bonjour',
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      add: 'Ajouter',
      loading: 'Chargement...',
      
      // Bot messages
      welcomeBot: 'Bienvenue ! Je suis prêt à vous aider à faire vos achats.',
      menuBot: 'Voici notre menu :',
      orderBot: 'Veuillez sélectionner les articles que vous souhaitez commander.',
      thankYouBot: 'Merci pour votre commande !'
    }
  },
  ar: {
    translation: {
      // Navigation
      dashboard: 'لوحة القيادة',
      campaigns: 'الحملات',
      orders: 'الطلبات',
      kitchen: 'المطبخ',
      analytics: 'التحليلات',
      customers: 'العملاء',
      inventory: 'المخزون',
      pos: 'نظام نقاط البيع',
      printer: 'طابعة حرارية',
      integrations: 'التكامل',
      botSales: 'مبيعات البوت',
      digitalProducts: 'المنتجات الرقمية',
      subscriptions: 'الاشتراكات',
      settings: 'الإعدادات',
      
      // Common words
      welcome: 'مرحباً',
      hello: 'أهلاً',
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      add: 'إضافة',
      loading: 'جاري التحميل...',
      
      // Bot messages
      welcomeBot: 'مرحباً! أنا مستعد لمساعدتك في التسوق.',
      menuBot: 'هذه قائمة الطعام لدينا:',
      orderBot: 'يرجى اختيار الأصناف التي تريد طلبها.',
      thankYouBot: 'شكراً لك على طلبك!'
    }
  },
  hi: {
    translation: {
      // Navigation
      dashboard: 'डैशबोर्ड',
      campaigns: 'अभियान',
      orders: 'ऑर्डर',
      kitchen: 'रसोई',
      analytics: 'विश्लेषण',
      customers: 'ग्राहक',
      inventory: 'इन्वेंटरी',
      pos: 'POS सिस्टम',
      printer: 'थर्मल प्रिंटर',
      integrations: 'एकीकरण',
      botSales: 'बॉट सेल्स',
      digitalProducts: 'डिजिटल उत्पाद',
      subscriptions: 'सदस्यता',
      settings: 'सेटिंग्स',
      
      // Common words
      welcome: 'स्वागत है',
      hello: 'नमस्ते',
      save: 'सेव करें',
      cancel: 'रद्द करें',
      delete: 'डिलीट करें',
      edit: 'संपादित करें',
      add: 'जोड़ें',
      loading: 'लोड हो रहा है...',
      
      // Bot messages
      welcomeBot: 'स्वागत है! मैं आपकी खरीदारी में मदद के लिए तैयार हूँ।',
      menuBot: 'यहाँ हमारा मेनू है:',
      orderBot: 'कृपया उन आइटमों का चयन करें जिन्हें आप ऑर्डर करना चाहते हैं।',
      thankYouBot: 'आपके ऑर्डर के लिए धन्यवाद!'
    }
  },
  pt: {
    translation: {
      // Navigation
      dashboard: 'Painel',
      campaigns: 'Campanhas',
      orders: 'Pedidos',
      kitchen: 'Cozinha',
      analytics: 'Análises',
      customers: 'Clientes',
      inventory: 'Inventário',
      pos: 'Sistema POS',
      printer: 'Impressora Térmica',
      integrations: 'Integrações',
      botSales: 'Vendas Bot',
      digitalProducts: 'Produtos Digitais',
      subscriptions: 'Assinaturas',
      settings: 'Configurações',
      
      // Common words
      welcome: 'Bem-vindo',
      hello: 'Olá',
      save: 'Salvar',
      cancel: 'Cancelar',
      delete: 'Excluir',
      edit: 'Editar',
      add: 'Adicionar',
      loading: 'Carregando...',
      
      // Bot messages
      welcomeBot: 'Bem-vindo! Estou pronto para ajudá-lo a fazer compras.',
      menuBot: 'Aqui está nosso cardápio:',
      orderBot: 'Por favor, selecione os itens que você quer pedir.',
      thankYouBot: 'Obrigado pelo seu pedido!'
    }
  },
  ru: {
    translation: {
      // Navigation
      dashboard: 'Панель',
      campaigns: 'Кампании',
      orders: 'Заказы',
      kitchen: 'Кухня',
      analytics: 'Аналитика',
      customers: 'Клиенты',
      inventory: 'Инвентарь',
      pos: 'POS Система',
      printer: 'Термопринтер',
      integrations: 'Интеграции',
      botSales: 'Продажи Бота',
      digitalProducts: 'Цифровые Продукты',
      subscriptions: 'Подписки',
      settings: 'Настройки',
      
      // Common words
      welcome: 'Добро пожаловать',
      hello: 'Привет',
      save: 'Сохранить',
      cancel: 'Отмена',
      delete: 'Удалить',
      edit: 'Редактировать',
      add: 'Добавить',
      loading: 'Загрузка...',
      
      // Bot messages
      welcomeBot: 'Добро пожаловать! Я готов помочь вам с покупками.',
      menuBot: 'Вот наше меню:',
      orderBot: 'Пожалуйста, выберите товары для заказа.',
      thankYouBot: 'Спасибо за ваш заказ!'
    }
  },
  de: {
    translation: {
      // Navigation
      dashboard: 'Dashboard',
      campaigns: 'Kampagnen',
      orders: 'Bestellungen',
      kitchen: 'Küche',
      analytics: 'Analysen',
      customers: 'Kunden',
      inventory: 'Inventar',
      pos: 'POS System',
      printer: 'Thermodrucker',
      integrations: 'Integrationen',
      botSales: 'Bot Verkäufe',
      digitalProducts: 'Digitale Produkte',
      subscriptions: 'Abonnements',
      settings: 'Einstellungen',
      
      // Common words
      welcome: 'Willkommen',
      hello: 'Hallo',
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      add: 'Hinzufügen',
      loading: 'Laden...',
      
      // Bot messages
      welcomeBot: 'Willkommen! Ich bin bereit, Ihnen beim Einkaufen zu helfen.',
      menuBot: 'Hier ist unser Menü:',
      orderBot: 'Bitte wählen Sie die Artikel aus, die Sie bestellen möchten.',
      thankYouBot: 'Vielen Dank für Ihre Bestellung!'
    }
  },
  th: {
    translation: {
      // Navigation
      dashboard: 'แดชบอร์ด',
      campaigns: 'แคมเปญ',
      orders: 'คำสั่งซื้อ',
      kitchen: 'ครัว',
      analytics: 'การวิเคราะห์',
      customers: 'ลูกค้า',
      inventory: 'สินค้าคงคลัง',
      pos: 'ระบบ POS',
      printer: 'เครื่องพิมพ์ความร้อน',
      integrations: 'การรวม',
      botSales: 'ยอดขายบอท',
      digitalProducts: 'ผลิตภัณฑ์ดิจิทัล',
      subscriptions: 'การสมัครสมาชิก',
      settings: 'การตั้งค่า',
      
      // Bot messages
      welcomeBot: 'ยินดีต้อนรับ! ฉันพร้อมช่วยคุณช้อปปิ้ง',
      menuBot: 'นี่คือเมนูของเรา:',
      orderBot: 'กรุณาเลือกรายการที่คุณต้องการสั่ง',
      thankYouBot: 'ขอบคุณสำหรับคำสั่งซื้อของคุณ!'
    }
  },
  vi: {
    translation: {
      // Navigation  
      dashboard: 'Bảng điều khiển',
      campaigns: 'Chiến dịch',
      orders: 'Đơn hàng',
      kitchen: 'Nhà bếp',
      analytics: 'Phân tích',
      customers: 'Khách hàng',
      inventory: 'Hàng tồn kho',
      pos: 'Hệ thống POS',
      printer: 'Máy in nhiệt',
      integrations: 'Tích hợp',
      botSales: 'Bán hàng Bot',
      digitalProducts: 'Sản phẩm số',
      subscriptions: 'Đăng ký',
      settings: 'Cài đặt',
      
      // Bot messages
      welcomeBot: 'Chào mừng! Tôi sẵn sàng giúp bạn mua sắm.',
      menuBot: 'Đây là thực đơn của chúng tôi:',
      orderBot: 'Vui lòng chọn các món bạn muốn đặt.',
      thankYouBot: 'Cảm ơn bạn đã đặt hàng!'
    }
  },
  ms: {
    translation: {
      // Navigation
      dashboard: 'Papan Pemuka',
      campaigns: 'Kempen',
      orders: 'Pesanan',
      kitchen: 'Dapur',
      analytics: 'Analitik',
      customers: 'Pelanggan',
      inventory: 'Inventori',
      pos: 'Sistem POS',
      printer: 'Pencetak Thermal',
      integrations: 'Integrasi',
      botSales: 'Jualan Bot',
      digitalProducts: 'Produk Digital',
      subscriptions: 'Langganan',
      settings: 'Tetapan',
      
      // Bot messages
      welcomeBot: 'Selamat datang! Saya bersedia membantu anda membeli-belah.',
      menuBot: 'Berikut adalah menu kami:',
      orderBot: 'Sila pilih item yang ingin anda pesan.',
      thankYouBot: 'Terima kasih atas pesanan anda!'
    }
  }
};

// Initialize i18n
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'id',
    debug: false,
    
    interpolation: {
      escapeValue: false,
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;