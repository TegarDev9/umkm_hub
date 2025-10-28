import React from 'react';
import { Printer, Download, Share } from 'lucide-react';
import { type ReceiptData } from '../../services/ThermalPrinter';

interface ReceiptPreviewProps {
  receiptData: ReceiptData;
  onPrint?: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}

export const ReceiptPreview: React.FC<ReceiptPreviewProps> = ({
  receiptData,
  onPrint,
  onDownload,
  onShare
}) => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-600 to-gray-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Printer size={20} />
            <h2 className="text-lg font-bold">Receipt Preview</h2>
          </div>
          <div className="text-sm opacity-90">
            {receiptData.orderId}
          </div>
        </div>
      </div>

      {/* Receipt Content */}
      <div className="p-6">
        <div className="max-w-sm mx-auto bg-white border border-gray-300 shadow-inner" style={{ fontFamily: "'Courier New', monospace" }}>
          {/* Receipt Paper */}
          <div className="p-4 text-xs leading-tight">
            {/* Business Header */}
            <div className="text-center mb-4">
              <div className="font-bold text-lg mb-1">{receiptData.businessName}</div>
              <div className="text-xs">{receiptData.businessAddress}</div>
              <div className="text-xs">Tel: {receiptData.businessPhone}</div>
            </div>

            {/* Separator */}
            <div className="border-t border-dashed border-gray-400 my-3"></div>

            {/* Order Info */}
            <div className="space-y-1 mb-3">
              <div className="flex justify-between">
                <span>Order ID:</span>
                <span>{receiptData.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span>Customer:</span>
                <span>{receiptData.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span>Phone:</span>
                <span>{receiptData.customerPhone}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span>{receiptData.timestamp.toLocaleDateString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span>{receiptData.timestamp.toLocaleTimeString('id-ID')}</span>
              </div>
              {receiptData.cashierName && (
                <div className="flex justify-between">
                  <span>Cashier:</span>
                  <span>{receiptData.cashierName}</span>
                </div>
              )}
            </div>

            {/* Separator */}
            <div className="border-t border-dashed border-gray-400 my-3"></div>

            {/* Items */}
            <div className="space-y-2 mb-3">
              {receiptData.items.map((item, index) => (
                <div key={index}>
                  <div className="font-medium">{item.name}</div>
                  <div className="flex justify-between">
                    <span>{item.quantity} x {formatCurrency(item.price)}</span>
                    <span>{formatCurrency(item.total)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Separator */}
            <div className="border-t border-dashed border-gray-400 my-3"></div>

            {/* Totals */}
            <div className="space-y-1 mb-3">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatCurrency(receiptData.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>{formatCurrency(receiptData.tax)}</span>
              </div>
              {receiptData.discount && receiptData.discount > 0 && (
                <div className="flex justify-between">
                  <span>Discount:</span>
                  <span>-{formatCurrency(receiptData.discount)}</span>
                </div>
              )}
              <div className="border-t border-gray-400 pt-1">
                <div className="flex justify-between font-bold text-sm">
                  <span>TOTAL:</span>
                  <span>{formatCurrency(receiptData.total)}</span>
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-dashed border-gray-400 my-3"></div>

            {/* Payment Info */}
            <div className="space-y-1 mb-3">
              <div className="flex justify-between">
                <span>Payment:</span>
                <span>{receiptData.paymentMethod.toUpperCase()}</span>
              </div>
              {receiptData.cashReceived && (
                <>
                  <div className="flex justify-between">
                    <span>Cash Received:</span>
                    <span>{formatCurrency(receiptData.cashReceived)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Change:</span>
                    <span>{formatCurrency(receiptData.change || 0)}</span>
                  </div>
                </>
              )}
            </div>

            {/* Notes */}
            {receiptData.notes && (
              <>
                <div className="border-t border-dashed border-gray-400 my-3"></div>
                <div className="mb-3">
                  <div className="font-medium mb-1">Notes:</div>
                  <div>{receiptData.notes}</div>
                </div>
              </>
            )}

            {/* Separator */}
            <div className="border-t border-dashed border-gray-400 my-3"></div>

            {/* Footer */}
            <div className="text-center space-y-1">
              <div>Terima kasih atas kunjungan Anda!</div>
              <div>Thank you for your visit!</div>
            </div>

            {/* QR Code placeholder */}
            <div className="text-center mt-3">
              <div className="w-16 h-16 bg-gray-200 mx-auto flex items-center justify-center text-xs">
                QR Code
              </div>
              <div className="text-xs mt-1">Scan untuk digital receipt</div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <div className="flex justify-center space-x-3">
          {onPrint && (
            <button
              onClick={onPrint}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors"
            >
              <Printer size={16} />
              <span>Print Receipt</span>
            </button>
          )}
          
          {onDownload && (
            <button
              onClick={onDownload}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-medium transition-colors"
            >
              <Download size={16} />
              <span>Download</span>
            </button>
          )}
          
          {onShare && (
            <button
              onClick={onShare}
              className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl font-medium transition-colors"
            >
              <Share size={16} />
              <span>Share</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};