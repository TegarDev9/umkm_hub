// Multilingual Bot Service untuk Telegram dan WhatsApp
import { supportedLanguages, type Language } from '../contexts/LanguageContext';

interface BotTranslations {
  [key: string]: {
    welcome: string;
    menu: string;
    cart: string;
    checkout: string;
    paymentMethods: string;
    orderConfirmed: string;
    thankYou: string;
    help: string;
    contact: string;
    promo: string;
    orderStatus: string;
  };
}

class MultilingualBotService {
  private translations: BotTranslations;

  constructor() {
    this.translations = this.initializeBotTranslations();
  }

  private initializeBotTranslations(): BotTranslations {
    return {
      id: {
        welcome: '🎉 Selamat datang di UMKM Hub Store!\n\nSaya siap membantu Anda berbelanja dengan mudah dan cepat.',
        menu: '📋 MENU LENGKAP\n\nPilih menu yang Anda inginkan:',
        cart: '🛒 KERANJANG BELANJA\n\nBerikut adalah pesanan Anda:',
        checkout: '💳 PILIH METODE PEMBAYARAN\n\nSilakan pilih cara pembayaran:',
        paymentMethods: '💵 COD (Bayar di Tempat)\n📱 QRIS/E-Wallet\n🏦 Transfer Bank\n💳 Kartu Kredit',
        orderConfirmed: '✅ PESANAN DIKONFIRMASI!\n\nPesanan Anda sedang diproses.',
        thankYou: 'Terima kasih atas kepercayaan Anda! 🙏',
        help: '❓ BANTUAN\n\nKami siap membantu Anda 24/7.',
        contact: '📞 HUBUNGI KAMI\n\nCustomer Service tersedia untuk Anda.',
        promo: '🔥 PROMO SPESIAL HARI INI!\n\nJangan sampai terlewat!',
        orderStatus: '📊 STATUS PESANAN\n\nBerikut status pesanan terbaru:'
      },
      en: {
        welcome: '🎉 Welcome to UMKM Hub Store!\n\nI\'m ready to help you shop easily and quickly.',
        menu: '📋 FULL MENU\n\nPlease select what you\'d like:',
        cart: '🛒 SHOPPING CART\n\nHere are your orders:',
        checkout: '💳 SELECT PAYMENT METHOD\n\nPlease choose payment method:',
        paymentMethods: '💵 COD (Cash on Delivery)\n📱 QRIS/E-Wallet\n🏦 Bank Transfer\n💳 Credit Card',
        orderConfirmed: '✅ ORDER CONFIRMED!\n\nYour order is being processed.',
        thankYou: 'Thank you for your trust! 🙏',
        help: '❓ HELP\n\nWe\'re here to assist you 24/7.',
        contact: '📞 CONTACT US\n\nCustomer Service is available for you.',
        promo: '🔥 TODAY\'S SPECIAL OFFERS!\n\nDon\'t miss out!',
        orderStatus: '📊 ORDER STATUS\n\nHere\'s your latest order status:'
      },
      zh: {
        welcome: '🎉 欢迎来到UMKM Hub商店！\n\n我准备好帮助您轻松快速地购物。',
        menu: '📋 完整菜单\n\n请选择您想要的：',
        cart: '🛒 购物车\n\n这是您的订单：',
        checkout: '💳 选择支付方式\n\n请选择支付方法：',
        paymentMethods: '💵 货到付款\n📱 二维码/电子钱包\n🏦 银行转账\n💳 信用卡',
        orderConfirmed: '✅ 订单已确认！\n\n您的订单正在处理中。',
        thankYou: '感谢您的信任！🙏',
        help: '❓ 帮助\n\n我们24/7为您服务。',
        contact: '📞 联系我们\n\n客服为您服务。',
        promo: '🔥 今日特别优惠！\n\n不要错过！',
        orderStatus: '📊 订单状态\n\n这是您最新的订单状态：'
      },
      ja: {
        welcome: '🎉 UMKM Hubストアへようこそ！\n\n簡単で迅速なお買い物をお手伝いします。',
        menu: '📋 フルメニュー\n\nご希望の商品をお選びください：',
        cart: '🛒 ショッピングカート\n\nご注文内容：',
        checkout: '💳 お支払い方法を選択\n\nお支払い方法をお選びください：',
        paymentMethods: '💵 代金引換\n📱 QR/電子ウォレット\n🏦 銀行振込\n💳 クレジットカード',
        orderConfirmed: '✅ ご注文確認済み！\n\nご注文を処理中です。',
        thankYou: 'ご信頼いただき、ありがとうございます！🙏',
        help: '❓ ヘルプ\n\n24時間365日サポートいたします。',
        contact: '📞 お問い合わせ\n\nカスタマーサービスをご利用ください。',
        promo: '🔥 本日限定特別オファー！\n\nお見逃しなく！',
        orderStatus: '📊 ご注文状況\n\n最新のご注文状況：'
      },
      ko: {
        welcome: '🎉 UMKM Hub 스토어에 오신 것을 환영합니다!\n\n쉽고 빠른 쇼핑을 도와드리겠습니다.',
        menu: '📋 전체 메뉴\n\n원하시는 메뉴를 선택해주세요:',
        cart: '🛒 장바구니\n\n주문 내역:',
        checkout: '💳 결제 방법 선택\n\n결제 방법을 선택해주세요:',
        paymentMethods: '💵 착불\n📱 QR/전자지갑\n🏦 은행이체\n💳 신용카드',
        orderConfirmed: '✅ 주문 확인!\n\n주문이 처리되고 있습니다.',
        thankYou: '믿어주셔서 감사합니다! 🙏',
        help: '❓ 도움말\n\n24시간 지원해드립니다.',
        contact: '📞 문의하기\n\n고객 서비스를 이용해주세요.',
        promo: '🔥 오늘의 특별 혜택!\n\n놓치지 마세요!',
        orderStatus: '📊 주문 상태\n\n최신 주문 상태:'
      },
      es: {
        welcome: '🎉 ¡Bienvenido a UMKM Hub Store!\n\nEstoy listo para ayudarte a comprar fácil y rápido.',
        menu: '📋 MENÚ COMPLETO\n\nPor favor selecciona lo que te gustaría:',
        cart: '🛒 CARRITO DE COMPRAS\n\nAquí están tus pedidos:',
        checkout: '💳 SELECCIONA MÉTODO DE PAGO\n\nPor favor elige el método de pago:',
        paymentMethods: '💵 Pago Contra Entrega\n📱 QRIS/E-Wallet\n🏦 Transferencia Bancaria\n💳 Tarjeta de Crédito',
        orderConfirmed: '✅ ¡PEDIDO CONFIRMADO!\n\nTu pedido está siendo procesado.',
        thankYou: '¡Gracias por tu confianza! 🙏',
        help: '❓ AYUDA\n\nEstamos aquí para asistirte 24/7.',
        contact: '📞 CONTÁCTANOS\n\nServicio al cliente disponible.',
        promo: '🔥 ¡OFERTAS ESPECIALES DE HOY!\n\n¡No te las pierdas!',
        orderStatus: '📊 ESTADO DEL PEDIDO\n\nAquí está tu último estado de pedido:'
      },
      fr: {
        welcome: '🎉 Bienvenue chez UMKM Hub Store!\n\nJe suis prêt à vous aider à faire vos achats facilement.',
        menu: '📋 MENU COMPLET\n\nVeuillez sélectionner ce que vous aimeriez:',
        cart: '🛒 PANIER\n\nVoici vos commandes:',
        checkout: '💳 SÉLECTIONNEZ LE MODE DE PAIEMENT\n\nVeuillez choisir le mode de paiement:',
        paymentMethods: '💵 Paiement à la Livraison\n📱 QRIS/E-Wallet\n🏦 Virement Bancaire\n💳 Carte de Crédit',
        orderConfirmed: '✅ COMMANDE CONFIRMÉE!\n\nVotre commande est en cours de traitement.',
        thankYou: 'Merci pour votre confiance! 🙏',
        help: '❓ AIDE\n\nNous sommes là pour vous aider 24h/24.',
        contact: '📞 NOUS CONTACTER\n\nService client disponible.',
        promo: '🔥 OFFRES SPÉCIALES AUJOURD\'HUI!\n\nNe les manquez pas!',
        orderStatus: '📊 ÉTAT DE LA COMMANDE\n\nVoici votre dernier état de commande:'
      },
      ar: {
        welcome: '🎉 مرحباً بكم في متجر UMKM Hub!\n\nأنا مستعد لمساعدتكم في التسوق بسهولة وسرعة.',
        menu: '📋 القائمة الكاملة\n\nيرجى اختيار ما تريدون:',
        cart: '🛒 عربة التسوق\n\nهذه طلباتكم:',
        checkout: '💳 اختيار طريقة الدفع\n\nيرجى اختيار طريقة الدفع:',
        paymentMethods: '💵 الدفع عند الاستلام\n📱 رمز الاستجابة السريعة/المحفظة الإلكترونية\n🏦 التحويل المصرفي\n💳 بطاقة ائتمان',
        orderConfirmed: '✅ تم تأكيد الطلب!\n\nيتم معالجة طلبكم.',
        thankYou: 'شكراً لثقتكم! 🙏',
        help: '❓ المساعدة\n\nنحن هنا لمساعدتكم على مدار الساعة.',
        contact: '📞 اتصلوا بنا\n\nخدمة العملاء متاحة.',
        promo: '🔥 عروض خاصة اليوم!\n\nلا تفوتوها!',
        orderStatus: '📊 حالة الطلب\n\nهذه أحدث حالة لطلبكم:'
      },
      hi: {
        welcome: '🎉 UMKM Hub स्टोर में आपका स्वागत है!\n\nमैं आपकी आसान और तेज़ खरीदारी में मदद के लिए तैयार हूँ।',
        menu: '📋 पूरा मेनू\n\nकृपया चुनें कि आप क्या चाहेंगे:',
        cart: '🛒 शॉपिंग कार्ट\n\nयहाँ आपके ऑर्डर हैं:',
        checkout: '💳 पेमेंट मेथड चुनें\n\nकृपया पेमेंट मेथड चुनें:',
        paymentMethods: '💵 घर पर भुगतान\n📱 QR/ई-वॉलेट\n🏦 बैंक ट्रांसफर\n💳 क्रेडिट कार्ड',
        orderConfirmed: '✅ ऑर्डर कन्फर्म!\n\nआपका ऑर्डर प्रोसेस हो रहा है।',
        thankYou: 'आपके भरोसे के लिए धन्यवाद! 🙏',
        help: '❓ मदद\n\nहम 24/7 आपकी सहायता के लिए यहाँ हैं।',
        contact: '📞 संपर्क करें\n\nकस्टमर सर्विस उपलब्ध है।',
        promo: '🔥 आज के विशेष ऑफर!\n\nमत चूकिए!',
        orderStatus: '📊 ऑर्डर स्टेटस\n\nआपका नवीनतम ऑर्डर स्टेटस:'
      },
      en: {
        welcome: '🎉 Welcome to UMKM Hub Store!\n\nI\'m ready to help you shop easily and quickly.',
        menu: '📋 FULL MENU\n\nPlease select what you\'d like:',
        cart: '🛒 SHOPPING CART\n\nHere are your orders:',
        checkout: '💳 SELECT PAYMENT METHOD\n\nPlease choose payment method:',
        paymentMethods: '💵 COD (Cash on Delivery)\n📱 QRIS/E-Wallet\n🏦 Bank Transfer\n💳 Credit Card',
        orderConfirmed: '✅ ORDER CONFIRMED!\n\nYour order is being processed.',
        thankYou: 'Thank you for your trust! 🙏',
        help: '❓ HELP\n\nWe\'re here to assist you 24/7.',
        contact: '📞 CONTACT US\n\nCustomer service is available.',
        promo: '🔥 TODAY\'S SPECIAL OFFERS!\n\nDon\'t miss out!',
        orderStatus: '📊 ORDER STATUS\n\nYour latest order status:'
      },
      zh: {
        welcome: '🎉 欢迎来到UMKM Hub商店！\n\n我准备好帮助您轻松快速地购物。',
        menu: '📋 完整菜单\n\n请选择您想要的：',
        cart: '🛒 购物车\n\n这是您的订单：',
        checkout: '💳 选择支付方式\n\n请选择支付方式：',
        paymentMethods: '💵 货到付款\n📱 二维码/电子钱包\n🏦 银行转账\n💳 信用卡',
        orderConfirmed: '✅ 订单已确认！\n\n您的订单正在处理中。',
        thankYou: '感谢您的信任！🙏',
        help: '❓ 帮助\n\n我们24小时为您服务。',
        contact: '📞 联系我们\n\n客户服务可用。',
        promo: '🔥 今日特别优惠！\n\n不要错过！',
        orderStatus: '📊 订单状态\n\n您的最新订单状态：'
      },
      ja: {
        welcome: '🎉 UMKM Hubストアへようこそ！\n\n簡単で迅速なお買い物をお手伝いします。',
        menu: '📋 フルメニュー\n\nご希望の商品をお選びください：',
        cart: '🛒 ショッピングカート\n\nご注文内容：',
        checkout: '💳 お支払い方法を選択\n\nお支払い方法をお選びください：',
        paymentMethods: '💵 代金引換\n📱 QR/電子ウォレット\n🏦 銀行振込\n💳 クレジットカード',
        orderConfirmed: '✅ ご注文確認済み！\n\nご注文を処理中です。',
        thankYou: 'ご信頼いただき、ありがとうございます！🙏',
        help: '❓ ヘルプ\n\n24時間365日サポートいたします。',
        contact: '📞 お問い合わせ\n\nカスタマーサービスをご利用ください。',
        promo: '🔥 本日限定特別オファー！\n\nお見逃しなく！',
        orderStatus: '📊 ご注文状況\n\n最新のご注文状況：'
      },
      ko: {
        welcome: '🎉 UMKM Hub 스토어에 오신 것을 환영합니다!\n\n쉽고 빠른 쇼핑을 도와드리겠습니다.',
        menu: '📋 전체 메뉴\n\n원하시는 것을 선택해주세요:',
        cart: '🛒 장바구니\n\n주문 내역:',
        checkout: '💳 결제 방법 선택\n\n결제 방법을 선택해주세요:',
        paymentMethods: '💵 착불\n📱 QR/전자지갑\n🏦 은행이체\n💳 신용카드',
        orderConfirmed: '✅ 주문 확인!\n\n주문이 처리되고 있습니다.',
        thankYou: '믿어주셔서 감사합니다! 🙏',
        help: '❓ 도움말\n\n24시간 지원해드립니다.',
        contact: '📞 문의하기\n\n고객 서비스를 이용해주세요.',
        promo: '🔥 오늘의 특별 혜택!\n\n놓치지 마세요!',
        orderStatus: '📊 주문 상태\n\n최신 주문 상태:'
      },
      es: {
        welcome: '🎉 ¡Bienvenido a UMKM Hub Store!\n\nEstoy listo para ayudarte a comprar fácil y rápido.',
        menu: '📋 MENÚ COMPLETO\n\nPor favor selecciona lo que te gustaría:',
        cart: '🛒 CARRITO DE COMPRAS\n\nAquí están tus pedidos:',
        checkout: '💳 SELECCIONA MÉTODO DE PAGO\n\nPor favor elige el método de pago:',
        paymentMethods: '💵 Pago Contra Entrega\n📱 QRIS/E-Wallet\n🏦 Transferencia Bancaria\n💳 Tarjeta de Crédito',
        orderConfirmed: '✅ ¡PEDIDO CONFIRMADO!\n\nTu pedido está siendo procesado.',
        thankYou: '¡Gracias por tu confianza! 🙏',
        help: '❓ AYUDA\n\nEstamos aquí para asistirte 24/7.',
        contact: '📞 CONTÁCTANOS\n\nServicio al cliente disponible.',
        promo: '🔥 ¡OFERTAS ESPECIALES DE HOY!\n\n¡No te las pierdas!',
        orderStatus: '📊 ESTADO DEL PEDIDO\n\nAquí está tu último estado de pedido:'
      },
      fr: {
        welcome: '🎉 Bienvenue chez UMKM Hub Store!\n\nJe suis prêt à vous aider à faire vos achats facilement.',
        menu: '📋 MENU COMPLET\n\nVeuillez sélectionner ce que vous aimeriez:',
        cart: '🛒 PANIER\n\nVoici vos commandes:',
        checkout: '💳 SÉLECTIONNEZ LE MODE DE PAIEMENT\n\nVeuillez choisir le mode de paiement:',
        paymentMethods: '💵 Paiement à la Livraison\n📱 QRIS/E-Wallet\n🏦 Virement Bancaire\n💳 Carte de Crédit',
        orderConfirmed: '✅ COMMANDE CONFIRMÉE!\n\nVotre commande est en cours de traitement.',
        thankYou: 'Merci pour votre confiance! 🙏',
        help: '❓ AIDE\n\nNous sommes là pour vous aider 24h/24.',
        contact: '📞 NOUS CONTACTER\n\nService client disponible.',
        promo: '🔥 OFFRES SPÉCIALES AUJOURD\'HUI!\n\nNe les manquez pas!',
        orderStatus: '📊 ÉTAT DE LA COMMANDE\n\nVoici votre dernier état de commande:'
      },
      ar: {
        welcome: '🎉 مرحباً بكم في متجر UMKM Hub!\n\nأنا مستعد لمساعدتكم في التسوق بسهولة وسرعة.',
        menu: '📋 القائمة الكاملة\n\nيرجى اختيار ما تريدون:',
        cart: '🛒 عربة التسوق\n\nهذه طلباتكم:',
        checkout: '💳 اختيار طريقة الدفع\n\nيرجى اختيار طريقة الدفع:',
        paymentMethods: '💵 الدفع عند الاستلام\n📱 رمز الاستجابة السريعة/المحفظة الإلكترونية\n🏦 التحويل المصرفي\n💳 بطاقة ائتمان',
        orderConfirmed: '✅ تم تأكيد الطلب!\n\nيتم معالجة طلبكم.',
        thankYou: 'شكراً لثقتكم! 🙏',
        help: '❓ المساعدة\n\nنحن هنا لمساعدتكم على مدار الساعة.',
        contact: '📞 اتصلوا بنا\n\nخدمة العملاء متاحة.',
        promo: '🔥 عروض خاصة اليوم!\n\nلا تفوتوها!',
        orderStatus: '📊 حالة الطلب\n\nهذه أحدث حالة لطلبكم:'
      },
      pt: {
        welcome: '🎉 Bem-vindo à UMKM Hub Store!\n\nEstou pronto para ajudá-lo a comprar facilmente.',
        menu: '📋 MENU COMPLETO\n\nPor favor, selecione o que gostaria:',
        cart: '🛒 CARRINHO DE COMPRAS\n\nAqui estão seus pedidos:',
        checkout: '💳 SELECIONE O MÉTODO DE PAGAMENTO\n\nPor favor, escolha o método de pagamento:',
        paymentMethods: '💵 Pagamento na Entrega\n📱 QRIS/E-Wallet\n🏦 Transferência Bancária\n💳 Cartão de Crédito',
        orderConfirmed: '✅ PEDIDO CONFIRMADO!\n\nSeu pedido está sendo processado.',
        thankYou: 'Obrigado pela sua confiança! 🙏',
        help: '❓ AJUDA\n\nEstamos aqui para ajudá-lo 24/7.',
        contact: '📞 ENTRE EM CONTATO\n\nAtendimento ao cliente disponível.',
        promo: '🔥 OFERTAS ESPECIAIS DE HOJE!\n\nNão perca!',
        orderStatus: '📊 STATUS DO PEDIDO\n\nAqui está seu último status de pedido:'
      },
      ru: {
        welcome: '🎉 Добро пожаловать в UMKM Hub Store!\n\nЯ готов помочь вам покупать легко и быстро.',
        menu: '📋 ПОЛНОЕ МЕНЮ\n\nПожалуйста, выберите что хотите:',
        cart: '🛒 КОРЗИНА\n\nВот ваши заказы:',
        checkout: '💳 ВЫБЕРИТЕ СПОСОБ ОПЛАТЫ\n\nПожалуйста, выберите способ оплаты:',
        paymentMethods: '💵 Оплата при доставке\n📱 QR/Электронный кошелек\n🏦 Банковский перевод\n💳 Кредитная карта',
        orderConfirmed: '✅ ЗАКАЗ ПОДТВЕРЖДЕН!\n\nВаш заказ обрабатывается.',
        thankYou: 'Спасибо за доверие! 🙏',
        help: '❓ ПОМОЩЬ\n\nМы здесь, чтобы помочь вам 24/7.',
        contact: '📞 СВЯЗАТЬСЯ С НАМИ\n\nСлужба поддержки доступна.',
        promo: '🔥 СЕГОДНЯШНИЕ СПЕЦИАЛЬНЫЕ ПРЕДЛОЖЕНИЯ!\n\nНе упустите!',
        orderStatus: '📊 СТАТУС ЗАКАЗА\n\nВот ваш последний статус заказа:'
      }
    };
  }

  // Get translated message
  getTranslation(language: string, key: keyof BotTranslations['id']): string {
    const lang = this.translations[language] || this.translations['en'];
    return lang[key] || this.translations['en'][key];
  }

  // Detect language dari user input
  detectLanguageFromInput(text: string): string {
    const languageIndicators = {
      id: ['selamat', 'terima', 'kasih', 'halo', 'menu', 'pesan', 'bayar', 'bantuan'],
      en: ['hello', 'menu', 'order', 'payment', 'help', 'thank', 'welcome'],
      zh: ['你好', '菜单', '订单', '支付', '帮助', '谢谢', '欢迎'],
      ja: ['こんにちは', 'メニュー', '注文', '支払い', 'ヘルプ', 'ありがとう'],
      ko: ['안녕', '메뉴', '주문', '결제', '도움', '감사', '환영'],
      es: ['hola', 'menú', 'orden', 'pago', 'ayuda', 'gracias', 'bienvenido'],
      fr: ['bonjour', 'menu', 'commande', 'paiement', 'aide', 'merci', 'bienvenue'],
      ar: ['مرحبا', 'قائمة', 'طلب', 'دفع', 'مساعدة', 'شكرا'],
      hi: ['नमस्ते', 'मेनू', 'ऑर्डर', 'पेमेंट', 'मदद', 'धन्यवाद'],
      pt: ['olá', 'menu', 'pedido', 'pagamento', 'ajuda', 'obrigado'],
      ru: ['привет', 'меню', 'заказ', 'оплата', 'помощь', 'спасибо']
    };

    const lowerText = text.toLowerCase();
    
    for (const [lang, indicators] of Object.entries(languageIndicators)) {
      if (indicators.some(indicator => lowerText.includes(indicator))) {
        return lang;
      }
    }

    return 'en'; // Default fallback
  }

  // Generate multilingual welcome message
  generateWelcomeMessage(detectedLanguage: string = 'id'): string {
    const translation = this.getTranslation(detectedLanguage, 'welcome');
    
    // Add language switch options
    const languageOptions = supportedLanguages
      .slice(0, 6) // Show top 6 languages
      .map(lang => `${lang.flag} ${lang.name}`)
      .join(' | ');

    return `${translation}\n\n🌍 Languages: ${languageOptions}\n\n💡 Type "LANGUAGE" to change language / Ketik "BAHASA" untuk ganti bahasa`;
  }

  // Get menu in specific language
  getLocalizedMenu(language: string): string {
    const menuTitle = this.getTranslation(language, 'menu');
    
    // Products dengan localized names
    const products = {
      id: [
        '🍛 Gudeg Yogya Spesial - Rp 25,000',
        '🍲 Soto Ayam Lamongan - Rp 18,000', 
        '🥗 Gado-gado Jakarta - Rp 15,000',
        '🧊 Es Teh Manis - Rp 5,000'
      ],
      en: [
        '🍛 Special Yogya Gudeg - Rp 25,000',
        '🍲 Lamongan Chicken Soup - Rp 18,000',
        '🥗 Jakarta Gado-gado - Rp 15,000', 
        '🧊 Sweet Iced Tea - Rp 5,000'
      ],
      zh: [
        '🍛 特色约日亚古德格 - 25,000印尼盾',
        '🍲 拉蒙安鸡汤 - 18,000印尼盾',
        '🥗 雅加达加多加多 - 15,000印尼盾',
        '🧊 甜冰茶 - 5,000印尼盾'
      ],
      ja: [
        '🍛 スペシャルヨグヤグデグ - 25,000ルピア',
        '🍲 ラモンガンチキンスープ - 18,000ルピア',
        '🥗 ジャカルタガドガド - 15,000ルピア',
        '🧊 甘いアイスティー - 5,000ルピア'
      ],
      ko: [
        '🍛 요그야 구데그 스페셜 - 25,000루피아',
        '🍲 라몽안 치킨수프 - 18,000루피아',
        '🥗 자카르타 가도가도 - 15,000루피아',
        '🧊 달콤한 아이스티 - 5,000루피아'
      ]
    };

    const localizedProducts = products[language as keyof typeof products] || products.en;
    
    return `${menuTitle}\n\n${localizedProducts.map((item, index) => `${index + 1}️⃣ ${item}`).join('\n')}`;
  }

  // Get order confirmation in specific language
  getOrderConfirmation(language: string, orderData: any): string {
    const confirmation = this.getTranslation(language, 'orderConfirmed');
    const thankYou = this.getTranslation(language, 'thankYou');
    
    return `${confirmation}\n\n📦 Order ID: ${orderData.orderId}\n💰 Total: ${this.formatCurrency(orderData.total, language)}\n\n${thankYou}`;
  }

  // Format currency untuk different locales
  formatCurrency(amount: number, language: string): string {
    const currencyMap = {
      id: { locale: 'id-ID', currency: 'IDR' },
      en: { locale: 'en-US', currency: 'USD', rate: 0.000067 },
      zh: { locale: 'zh-CN', currency: 'CNY', rate: 0.00048 },
      ja: { locale: 'ja-JP', currency: 'JPY', rate: 0.0098 },
      ko: { locale: 'ko-KR', currency: 'KRW', rate: 0.088 },
      es: { locale: 'es-ES', currency: 'EUR', rate: 0.000062 },
      fr: { locale: 'fr-FR', currency: 'EUR', rate: 0.000062 },
      ar: { locale: 'ar-SA', currency: 'SAR', rate: 0.00025 },
      hi: { locale: 'hi-IN', currency: 'INR', rate: 0.0056 },
      pt: { locale: 'pt-BR', currency: 'BRL', rate: 0.00034 },
      ru: { locale: 'ru-RU', currency: 'RUB', rate: 0.0062 }
    };

    const config = currencyMap[language as keyof typeof currencyMap] || currencyMap.id;
    const convertedAmount = language === 'id' ? amount : amount * config.rate;

    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.currency,
      minimumFractionDigits: 0,
    }).format(convertedAmount);
  }

  // Get supported languages list
  getSupportedLanguages(): Language[] {
    return supportedLanguages;
  }

  // Check if language is RTL
  isRTLLanguage(language: string): boolean {
    const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
    return rtlLanguages.includes(language);
  }
}

export default new MultilingualBotService();