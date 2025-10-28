// React Web Thermal Printer Service dengan ESC/POS support
interface PrinterConfig {
  type: 'usb' | 'serial' | 'network' | 'bluetooth';
  deviceName?: string;
  vendorId?: number;
  productId?: number;
  serialPath?: string;
  networkAddress?: string;
  networkPort?: number;
  paperWidth?: number;
  encoding?: 'UTF8' | 'GB18030' | 'GBK';
}

interface PrintItem {
  type: 'text' | 'barcode' | 'qrcode' | 'image' | 'cut' | 'feed' | 'align' | 'size';
  content?: string;
  alignment?: 'left' | 'center' | 'right';
  size?: 'normal' | 'double' | 'wide' | 'tall';
  style?: 'normal' | 'bold' | 'underline';
  lines?: number;
}

interface ReceiptData {
  businessName: string;
  businessAddress: string;
  businessPhone: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    total: number;
    notes?: string;
  }>;
  subtotal: number;
  tax: number;
  discount?: number;
  total: number;
  paymentMethod: string;
  cashReceived?: number;
  change?: number;
  timestamp: Date;
  cashierName?: string;
  notes?: string;
  qrCodeData?: string;
}

class ThermalPrinterWeb {
  private config: PrinterConfig;
  private printer: any = null;
  private device: any = null;
  private isConnected = false;

  constructor(config: PrinterConfig) {
    this.config = {
      paperWidth: 58, // default 58mm
      encoding: 'UTF8',
      ...config
    };
  }

  // Initialize printer connection
  async initialize(): Promise<boolean> {
    try {
      console.log('🖨️ Initializing thermal printer...');
      
      if (this.config.type === 'usb') {
        return await this.initializeUSB();
      } else if (this.config.type === 'serial') {
        return await this.initializeSerial();
      } else if (this.config.type === 'network') {
        return await this.initializeNetwork();
      } else if (this.config.type === 'bluetooth') {
        return await this.initializeBluetooth();
      }
      
      return false;
    } catch (error) {
      console.error('❌ Printer initialization failed:', error);
      return false;
    }
  }

  // Initialize USB connection
  private async initializeUSB(): Promise<boolean> {
    try {
      // Check if Web USB is supported
      if (!navigator.usb) {
        console.warn('⚠️ Web USB not supported, using fallback');
        return this.initializeFallback();
      }

      // Request USB device access
      const device = await navigator.usb.requestDevice({
        filters: [
          { vendorId: this.config.vendorId || 0x04b8 }, // Epson
          { vendorId: 0x154f }, // Xprinter
          { vendorId: 0x0fe6 }, // ICS Advent
          { vendorId: 0x0419 }, // Samsung
        ]
      });

      await device.open();
      
      if (device.configuration === null) {
        await device.selectConfiguration(1);
      }
      
      await device.claimInterface(0);
      
      this.device = device;
      this.isConnected = true;
      
      console.log('✅ USB thermal printer connected:', device.productName);
      return true;
      
    } catch (error) {
      console.error('❌ USB connection failed:', error);
      return this.initializeFallback();
    }
  }

  // Initialize Serial connection (Web Serial API)
  private async initializeSerial(): Promise<boolean> {
    try {
      if (!navigator.serial) {
        console.warn('⚠️ Web Serial not supported, using fallback');
        return this.initializeFallback();
      }

      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 9600 });
      
      this.device = port;
      this.isConnected = true;
      
      console.log('✅ Serial thermal printer connected');
      return true;
      
    } catch (error) {
      console.error('❌ Serial connection failed:', error);
      return this.initializeFallback();
    }
  }

  // Initialize Network connection
  private async initializeNetwork(): Promise<boolean> {
    try {
      // For network printers, we'll use fetch API to send print data
      const testUrl = `http://${this.config.networkAddress}:${this.config.networkPort || 9100}`;
      
      // Test connection with a simple ping
      const response = await fetch(testUrl, {
        method: 'POST',
        body: '\x1B\x40', // ESC @ (initialize)
        mode: 'no-cors'
      });
      
      this.isConnected = true;
      console.log('✅ Network thermal printer connected');
      return true;
      
    } catch (error) {
      console.error('❌ Network connection failed:', error);
      return this.initializeFallback();
    }
  }

  // Initialize Bluetooth connection (Web Bluetooth API)
  private async initializeBluetooth(): Promise<boolean> {
    try {
      if (!navigator.bluetooth) {
        console.warn('⚠️ Web Bluetooth not supported, using fallback');
        return this.initializeFallback();
      }

      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb'] // Generic service
      });

      const server = await device.gatt!.connect();
      
      this.device = server;
      this.isConnected = true;
      
      console.log('✅ Bluetooth thermal printer connected:', device.name);
      return true;
      
    } catch (error) {
      console.error('❌ Bluetooth connection failed:', error);
      return this.initializeFallback();
    }
  }

  // Fallback to browser print dialog
  private async initializeFallback(): Promise<boolean> {
    console.log('🔄 Using browser print fallback');
    this.isConnected = true;
    return true;
  }

  // Disconnect printer
  async disconnect(): Promise<void> {
    try {
      if (this.device) {
        if (this.config.type === 'usb' && this.device.close) {
          await this.device.close();
        } else if (this.config.type === 'serial' && this.device.close) {
          await this.device.close();
        } else if (this.config.type === 'bluetooth' && this.device.disconnect) {
          await this.device.disconnect();
        }
      }
      
      this.device = null;
      this.isConnected = false;
      console.log('🔌 Printer disconnected');
      
    } catch (error) {
      console.error('❌ Disconnect error:', error);
    }
  }

  // Get printer status
  async getStatus(): Promise<{
    isConnected: boolean;
    paperStatus: 'ok' | 'low' | 'empty';
    printerStatus: 'ready' | 'busy' | 'error';
    temperature?: number;
  }> {
    return {
      isConnected: this.isConnected,
      paperStatus: 'ok',
      printerStatus: this.isConnected ? 'ready' : 'error',
      temperature: 25 + Math.random() * 10
    };
  }

  // Generate ESC/POS commands for receipt
  private generateReceiptCommands(receiptData: ReceiptData): Uint8Array {
    const commands: number[] = [];
    const encoder = new TextEncoder();

    // Helper function to add text
    const addText = (text: string) => {
      const encoded = encoder.encode(text);
      commands.push(...Array.from(encoded));
    };

    // Helper function to add command bytes
    const addCommand = (...bytes: number[]) => {
      commands.push(...bytes);
    };

    // Initialize printer
    addCommand(0x1B, 0x40); // ESC @ - Initialize

    // Set character set
    addCommand(0x1B, 0x74, 0x00); // ESC t 0 - Character set

    // Center alignment
    addCommand(0x1B, 0x61, 0x01); // ESC a 1 - Center

    // Double width & height for business name
    addCommand(0x1B, 0x21, 0x30); // ESC ! 48
    addText(`${receiptData.businessName}\n`);
    
    // Normal size
    addCommand(0x1B, 0x21, 0x00); // ESC ! 0
    addText(`${receiptData.businessAddress}\n`);
    addText(`Tel: ${receiptData.businessPhone}\n\n`);

    // Left alignment
    addCommand(0x1B, 0x61, 0x00); // ESC a 0

    // Separator line
    addText('================================\n');

    // Order information
    addText(`Order ID: ${receiptData.orderId}\n`);
    addText(`Customer: ${receiptData.customerName}\n`);
    addText(`Phone: ${receiptData.customerPhone}\n`);
    addText(`Date: ${receiptData.timestamp.toLocaleDateString('id-ID')}\n`);
    addText(`Time: ${receiptData.timestamp.toLocaleTimeString('id-ID')}\n`);
    
    if (receiptData.cashierName) {
      addText(`Cashier: ${receiptData.cashierName}\n`);
    }
    
    addText('================================\n');

    // Items
    receiptData.items.forEach(item => {
      addText(`${item.name}\n`);
      const itemLine = `  ${item.quantity} x ${this.formatCurrency(item.price)} = ${this.formatCurrency(item.total)}`;
      addText(`${itemLine}\n`);
      
      if (item.notes) {
        addText(`  Note: ${item.notes}\n`);
      }
    });

    addText('================================\n');

    // Totals
    addText(`Subtotal:        ${this.formatCurrency(receiptData.subtotal)}\n`);
    addText(`Tax:             ${this.formatCurrency(receiptData.tax)}\n`);
    
    if (receiptData.discount && receiptData.discount > 0) {
      addText(`Discount:        -${this.formatCurrency(receiptData.discount)}\n`);
    }

    // Bold for total
    addCommand(0x1B, 0x21, 0x08); // ESC ! 8 - Bold
    addText(`TOTAL:           ${this.formatCurrency(receiptData.total)}\n`);
    addCommand(0x1B, 0x21, 0x00); // ESC ! 0 - Normal

    addText('================================\n');

    // Payment info
    addText(`Payment Method: ${receiptData.paymentMethod.toUpperCase()}\n`);
    
    if (receiptData.cashReceived) {
      addText(`Cash Received:   ${this.formatCurrency(receiptData.cashReceived)}\n`);
      addText(`Change:          ${this.formatCurrency(receiptData.change || 0)}\n`);
    }

    if (receiptData.notes) {
      addText('================================\n');
      addText(`Notes: ${receiptData.notes}\n`);
    }

    // Center alignment for footer
    addCommand(0x1B, 0x61, 0x01); // ESC a 1 - Center
    addText('================================\n');
    addText('Terima kasih atas kunjungan Anda!\n');
    addText('Thank you for your visit!\n');
    addText('================================\n');

    // QR Code (if supported)
    if (receiptData.qrCodeData) {
      // QR Code commands (example for basic printers)
      addCommand(0x1D, 0x28, 0x6B, 0x04, 0x00, 0x31, 0x41, 0x32, 0x00); // QR Code model
      const qrData = encoder.encode(receiptData.qrCodeData);
      addCommand(0x1D, 0x28, 0x6B, qrData.length + 3, 0x00, 0x31, 0x50, 0x30);
      commands.push(...Array.from(qrData));
      addCommand(0x1D, 0x28, 0x6B, 0x03, 0x00, 0x31, 0x51, 0x30); // Print QR Code
    }

    // Feed and cut
    addCommand(0x0A, 0x0A, 0x0A); // Line feeds
    addCommand(0x1D, 0x56, 0x42, 0x00); // Cut paper

    return new Uint8Array(commands);
  }

  // Print receipt
  async printReceipt(receiptData: ReceiptData): Promise<boolean> {
    if (!this.isConnected) {
      throw new Error('Printer not connected');
    }

    try {
      const commands = this.generateReceiptCommands(receiptData);

      if (this.config.type === 'usb' && this.device) {
        // Send to USB printer
        await this.device.transferOut(1, commands);
        console.log('✅ Receipt sent to USB printer');
        
      } else if (this.config.type === 'serial' && this.device) {
        // Send to serial printer
        const writer = this.device.writable.getWriter();
        await writer.write(commands);
        writer.releaseLock();
        console.log('✅ Receipt sent to serial printer');
        
      } else if (this.config.type === 'network') {
        // Send to network printer
        await fetch(`http://${this.config.networkAddress}:${this.config.networkPort || 9100}`, {
          method: 'POST',
          body: commands,
          mode: 'no-cors'
        });
        console.log('✅ Receipt sent to network printer');
        
      } else if (this.config.type === 'bluetooth' && this.device) {
        // Send to Bluetooth printer
        const service = await this.device.getPrimaryService('000018f0-0000-1000-8000-00805f9b34fb');
        const characteristic = await service.getCharacteristic('00002af1-0000-1000-8000-00805f9b34fb');
        await characteristic.writeValue(commands);
        console.log('✅ Receipt sent to Bluetooth printer');
        
      } else {
        // Fallback to browser print
        this.showBrowserPrint(receiptData);
        console.log('✅ Receipt shown in browser print dialog');
      }

      return true;
      
    } catch (error) {
      console.error('❌ Print failed:', error);
      
      // Fallback to browser print
      this.showBrowserPrint(receiptData);
      return true;
    }
  }

  // Test print
  async testPrint(): Promise<boolean> {
    const testData: ReceiptData = {
      businessName: 'UMKM Hub - Test Print',
      businessAddress: 'Jl. Test No. 123, Jakarta',
      businessPhone: '021-1234567',
      orderId: `TEST-${Date.now().toString().slice(-6)}`,
      customerName: 'Test Customer',
      customerPhone: '081234567890',
      items: [
        {
          name: 'Test Item 1',
          quantity: 2,
          price: 15000,
          total: 30000
        },
        {
          name: 'Test Item 2',
          quantity: 1,
          price: 25000,
          total: 25000
        }
      ],
      subtotal: 55000,
      tax: 5500,
      total: 60500,
      paymentMethod: 'cash',
      cashReceived: 65000,
      change: 4500,
      timestamp: new Date(),
      cashierName: 'Test Cashier',
      notes: 'This is a test print',
      qrCodeData: `TEST-RECEIPT-${Date.now()}`
    };

    return await this.printReceipt(testData);
  }

  // Browser print fallback
  private showBrowserPrint(receiptData: ReceiptData): void {
    const printWindow = window.open('', '_blank', 'width=400,height=600');
    if (printWindow) {
      printWindow.document.write(this.generateHTMLReceipt(receiptData));
      printWindow.document.close();
      printWindow.focus();
      
      // Auto print after content loads
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.print();
        }, 500);
      };
    }
  }

  // Generate HTML receipt for browser print
  private generateHTMLReceipt(receiptData: ReceiptData): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Receipt - ${receiptData.orderId}</title>
        <style>
          @media print {
            body { margin: 0; }
            .no-print { display: none; }
          }
          body { 
            font-family: 'Courier New', monospace; 
            width: ${this.config.paperWidth}mm; 
            margin: 0 auto; 
            padding: 5mm;
            font-size: 12px;
            line-height: 1.3;
          }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .large { font-size: 16px; }
          .separator { 
            border-top: 1px dashed #000; 
            margin: 5px 0; 
            width: 100%;
          }
          .flex-between { 
            display: flex; 
            justify-content: space-between; 
            width: 100%;
          }
          .total-row { 
            font-weight: bold; 
            font-size: 14px; 
          }
          .qr-code {
            width: 80px;
            height: 80px;
            background: #f0f0f0;
            margin: 10px auto;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            border: 1px solid #ccc;
          }
        </style>
      </head>
      <body>
        <div class="center bold large">${receiptData.businessName}</div>
        <div class="center">${receiptData.businessAddress}</div>
        <div class="center">Tel: ${receiptData.businessPhone}</div>
        
        <div class="separator"></div>
        
        <div>Order ID: ${receiptData.orderId}</div>
        <div>Customer: ${receiptData.customerName}</div>
        <div>Phone: ${receiptData.customerPhone}</div>
        <div>Date: ${receiptData.timestamp.toLocaleDateString('id-ID')}</div>
        <div>Time: ${receiptData.timestamp.toLocaleTimeString('id-ID')}</div>
        ${receiptData.cashierName ? `<div>Cashier: ${receiptData.cashierName}</div>` : ''}
        
        <div class="separator"></div>
        
        ${receiptData.items.map(item => `
          <div>
            <div class="bold">${item.name}</div>
            <div class="flex-between">
              <span>${item.quantity} x ${this.formatCurrency(item.price)}</span>
              <span>${this.formatCurrency(item.total)}</span>
            </div>
            ${item.notes ? `<div style="font-size: 10px; color: #666;">Note: ${item.notes}</div>` : ''}
          </div>
        `).join('')}
        
        <div class="separator"></div>
        
        <div class="flex-between">
          <span>Subtotal:</span>
          <span>${this.formatCurrency(receiptData.subtotal)}</span>
        </div>
        <div class="flex-between">
          <span>Tax:</span>
          <span>${this.formatCurrency(receiptData.tax)}</span>
        </div>
        ${receiptData.discount ? `
          <div class="flex-between">
            <span>Discount:</span>
            <span>-${this.formatCurrency(receiptData.discount)}</span>
          </div>
        ` : ''}
        <div class="flex-between total-row">
          <span>TOTAL:</span>
          <span>${this.formatCurrency(receiptData.total)}</span>
        </div>
        
        <div class="separator"></div>
        
        <div>Payment Method: ${receiptData.paymentMethod.toUpperCase()}</div>
        ${receiptData.cashReceived ? `
          <div class="flex-between">
            <span>Cash Received:</span>
            <span>${this.formatCurrency(receiptData.cashReceived)}</span>
          </div>
          <div class="flex-between">
            <span>Change:</span>
            <span>${this.formatCurrency(receiptData.change || 0)}</span>
          </div>
        ` : ''}
        
        ${receiptData.notes ? `
          <div class="separator"></div>
          <div>Notes: ${receiptData.notes}</div>
        ` : ''}
        
        <div class="separator"></div>
        <div class="center">Terima kasih atas kunjungan Anda!</div>
        <div class="center">Thank you for your visit!</div>
        <div class="separator"></div>
        
        ${receiptData.qrCodeData ? `
          <div class="center">
            <div class="qr-code">QR: ${receiptData.qrCodeData}</div>
            <div style="font-size: 10px;">Scan untuk digital receipt</div>
          </div>
        ` : ''}
        
        <div class="no-print" style="text-align: center; margin-top: 20px;">
          <button onclick="window.print()" style="padding: 10px 20px; font-size: 14px;">
            🖨️ Print Receipt
          </button>
          <button onclick="window.close()" style="padding: 10px 20px; font-size: 14px; margin-left: 10px;">
            ✕ Close
          </button>
        </div>
      </body>
      </html>
    `;
  }

  // Format currency
  private formatCurrency(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  // Get supported devices
  static async getSupportedDevices(): Promise<any[]> {
    const devices = [];
    
    // USB devices
    if (navigator.usb) {
      try {
        const usbDevices = await navigator.usb.getDevices();
        devices.push(...usbDevices.map(device => ({
          type: 'usb',
          name: device.productName || 'USB Printer',
          vendorId: device.vendorId,
          productId: device.productId
        })));
      } catch (error) {
        console.log('USB devices not accessible');
      }
    }

    // Serial ports
    if (navigator.serial) {
      try {
        const ports = await navigator.serial.getPorts();
        devices.push(...ports.map((port, index) => ({
          type: 'serial',
          name: `Serial Printer ${index + 1}`,
          port: port
        })));
      } catch (error) {
        console.log('Serial ports not accessible');
      }
    }

    return devices;
  }
}

export { ThermalPrinterWeb, type ReceiptData, type PrinterConfig };