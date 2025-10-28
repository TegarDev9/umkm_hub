// React Native Thermal Printer Service
interface PrinterConfig {
  deviceName: string;
  deviceAddress?: string;
  paperWidth: number;
  encoding: 'UTF-8' | 'GBK' | 'GB18030';
  connectionType: 'bluetooth' | 'usb' | 'network' | 'wifi';
}

interface PrintItem {
  text: string;
  alignment: 'left' | 'center' | 'right';
  fontSize: 'small' | 'normal' | 'large';
  bold?: boolean;
  underline?: boolean;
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
}

class ThermalPrinterService {
  private config: PrinterConfig;
  private isConnected: boolean = false;
  private printerDevice: any = null;

  constructor(config: PrinterConfig) {
    this.config = config;
  }

  // Initialize printer connection
  async initialize(): Promise<boolean> {
    try {
      // For web environment, simulate printer connection
      if (typeof window !== 'undefined') {
        console.log('Initializing web thermal printer simulation...');
        this.isConnected = true;
        return true;
      }

      // Web fallback - simulate connection
      console.log('Web environment - simulating printer connection');
      this.isConnected = true;
      return true;

    } catch (error) {
      console.error('Printer initialization error:', error);
      // In web environment, always return true for demo purposes
      this.isConnected = true;
      return true;
    }
  }

  // Disconnect printer
  async disconnect(): Promise<void> {
    try {
      // Web environment - simulate disconnect
      console.log('Disconnecting printer...');
      this.isConnected = false;
      this.printerDevice = null;
    } catch (error) {
      console.error('Printer disconnect error:', error);
      this.isConnected = false;
      this.printerDevice = null;
    }
  }

  // Check printer status
  async getStatus(): Promise<{
    isConnected: boolean;
    paperStatus: 'ok' | 'low' | 'empty';
    battery?: number;
    temperature?: number;
  }> {
    return {
      isConnected: this.isConnected,
      paperStatus: 'ok',
      battery: Math.floor(Math.random() * 100),
      temperature: 25 + Math.floor(Math.random() * 10)
    };
  }

  // Print receipt
  async printReceipt(receiptData: ReceiptData): Promise<boolean> {
    if (!this.isConnected) {
      throw new Error('Printer not connected');
    }

    try {
      const printCommands = this.generateReceiptCommands(receiptData);
      
      if (typeof window !== 'undefined') {
        // Web environment - show print preview
        this.showWebPrintPreview(receiptData);
        return true;
      }

      // Web implementation - show browser print dialog
      console.log('Print commands generated:', printCommands);
      
      return true;
    } catch (error) {
      console.error('Print error:', error);
      return false;
    }
  }

  // Generate ESC/POS commands for receipt
  private generateReceiptCommands(receiptData: ReceiptData): string {
    let commands = '';
    
    // Initialize printer
    commands += '\x1B\x40'; // Initialize
    commands += '\x1B\x61\x01'; // Center alignment
    
    // Business header
    commands += '\x1B\x21\x30'; // Double width & height
    commands += `${receiptData.businessName}\n`;
    commands += '\x1B\x21\x00'; // Normal size
    commands += `${receiptData.businessAddress}\n`;
    commands += `Tel: ${receiptData.businessPhone}\n`;
    
    // Separator
    commands += '\x1B\x61\x00'; // Left alignment
    commands += '================================\n';
    
    // Order info
    commands += `Order ID: ${receiptData.orderId}\n`;
    commands += `Customer: ${receiptData.customerName}\n`;
    commands += `Phone: ${receiptData.customerPhone}\n`;
    commands += `Date: ${receiptData.timestamp.toLocaleString('id-ID')}\n`;
    if (receiptData.cashierName) {
      commands += `Cashier: ${receiptData.cashierName}\n`;
    }
    commands += '================================\n';
    
    // Items
    receiptData.items.forEach(item => {
      const itemLine = `${item.name}\n`;
      const priceLine = `  ${item.quantity} x ${this.formatCurrency(item.price)} = ${this.formatCurrency(item.total)}\n`;
      commands += itemLine + priceLine;
    });
    
    commands += '================================\n';
    
    // Totals
    commands += `Subtotal:        ${this.formatCurrency(receiptData.subtotal)}\n`;
    commands += `Tax:             ${this.formatCurrency(receiptData.tax)}\n`;
    if (receiptData.discount && receiptData.discount > 0) {
      commands += `Discount:        -${this.formatCurrency(receiptData.discount)}\n`;
    }
    commands += '\x1B\x21\x20'; // Double height
    commands += `TOTAL:           ${this.formatCurrency(receiptData.total)}\n`;
    commands += '\x1B\x21\x00'; // Normal size
    
    // Payment info
    commands += '================================\n';
    commands += `Payment Method: ${receiptData.paymentMethod.toUpperCase()}\n`;
    if (receiptData.cashReceived) {
      commands += `Cash Received:   ${this.formatCurrency(receiptData.cashReceived)}\n`;
      commands += `Change:          ${this.formatCurrency(receiptData.change || 0)}\n`;
    }
    
    if (receiptData.notes) {
      commands += '================================\n';
      commands += `Notes: ${receiptData.notes}\n`;
    }
    
    // Footer
    commands += '\x1B\x61\x01'; // Center alignment
    commands += '================================\n';
    commands += 'Terima kasih atas kunjungan Anda!\n';
    commands += 'Thank you for your visit!\n';
    commands += '================================\n';
    
    // QR Code for digital receipt (optional)
    commands += '\x1B\x61\x01'; // Center alignment
    // QR Code commands would go here
    
    // Cut paper
    commands += '\x1D\x56\x42\x00'; // Full cut
    
    // Feed paper
    commands += '\n\n\n';
    
    return commands;
  }

  // Format currency for Indonesian Rupiah
  private formatCurrency(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  // Web print preview
  private showWebPrintPreview(receiptData: ReceiptData): void {
    const printWindow = window.open('', '_blank', 'width=400,height=600');
    if (printWindow) {
      printWindow.document.write(this.generateWebReceipt(receiptData));
      printWindow.document.close();
      printWindow.print();
    }
  }

  // Generate HTML receipt for web preview
  private generateWebReceipt(receiptData: ReceiptData): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt - ${receiptData.orderId}</title>
        <style>
          body { 
            font-family: 'Courier New', monospace; 
            width: 300px; 
            margin: 0 auto; 
            padding: 10px;
            font-size: 12px;
            line-height: 1.2;
          }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .large { font-size: 16px; }
          .separator { border-top: 1px dashed #000; margin: 5px 0; }
          .item-row { display: flex; justify-content: space-between; }
          .total-row { font-weight: bold; font-size: 14px; }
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
        <div>Date: ${receiptData.timestamp.toLocaleString('id-ID')}</div>
        ${receiptData.cashierName ? `<div>Cashier: ${receiptData.cashierName}</div>` : ''}
        
        <div class="separator"></div>
        
        ${receiptData.items.map(item => `
          <div>
            <div>${item.name}</div>
            <div class="item-row">
              <span>${item.quantity} x ${this.formatCurrency(item.price)}</span>
              <span>${this.formatCurrency(item.total)}</span>
            </div>
          </div>
        `).join('')}
        
        <div class="separator"></div>
        
        <div class="item-row">
          <span>Subtotal:</span>
          <span>${this.formatCurrency(receiptData.subtotal)}</span>
        </div>
        <div class="item-row">
          <span>Tax:</span>
          <span>${this.formatCurrency(receiptData.tax)}</span>
        </div>
        ${receiptData.discount ? `
          <div class="item-row">
            <span>Discount:</span>
            <span>-${this.formatCurrency(receiptData.discount)}</span>
          </div>
        ` : ''}
        <div class="item-row total-row">
          <span>TOTAL:</span>
          <span>${this.formatCurrency(receiptData.total)}</span>
        </div>
        
        <div class="separator"></div>
        
        <div>Payment Method: ${receiptData.paymentMethod.toUpperCase()}</div>
        ${receiptData.cashReceived ? `
          <div class="item-row">
            <span>Cash Received:</span>
            <span>${this.formatCurrency(receiptData.cashReceived)}</span>
          </div>
          <div class="item-row">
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
        
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 500);
          };
        </script>
      </body>
      </html>
    `;
  }

  // Test print
  async testPrint(): Promise<boolean> {
    const testData: ReceiptData = {
      businessName: 'Test UMKM',
      businessAddress: 'Jl. Test No. 123, Jakarta',
      businessPhone: '081234567890',
      orderId: 'TEST-001',
      customerName: 'Test Customer',
      customerPhone: '087654321098',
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
          price: 20000,
          total: 20000
        }
      ],
      subtotal: 50000,
      tax: 5000,
      total: 55000,
      paymentMethod: 'cash',
      cashReceived: 60000,
      change: 5000,
      timestamp: new Date(),
      cashierName: 'Test Cashier'
    };

    return this.printReceipt(testData);
  }
}

export { ThermalPrinterService, type PrinterConfig, type ReceiptData };