import React, { useState, useEffect } from 'react';
import { CreditCard, Smartphone, QrCode, Building2, Wallet, Clock, CheckCircle, XCircle } from 'lucide-react';

interface PaymentMethod {
  id: string;
  name: string;
  type: 'qr' | 'ewallet' | 'bank' | 'card';
  icon: React.ReactNode;
  fees: number;
  processingTime: string;
  description: string;
}

interface XenditPaymentProps {
  amount: number;
  orderId: string;
  customerEmail: string;
  onSuccess: (paymentData: any) => void;
  onError: (error: string) => void;
}

export const XenditPayment: React.FC<XenditPaymentProps> = ({
  amount,
  orderId,
  customerEmail,
  onSuccess,
  onError
}) => {
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(300); // 5 minutes

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'qris',
      name: 'QRIS',
      type: 'qr',
      icon: <QrCode size={24} className="text-blue-600" />,
      fees: 0.7,
      processingTime: 'Instant',
      description: 'Scan QR dengan aplikasi bank atau e-wallet'
    },
    {
      id: 'ovo',
      name: 'OVO',
      type: 'ewallet',
      icon: <Smartphone size={24} className="text-purple-600" />,
      fees: 2.0,
      processingTime: 'Instant',
      description: 'Bayar dengan saldo OVO'
    },
    {
      id: 'dana',
      name: 'DANA',
      type: 'ewallet',
      icon: <Wallet size={24} className="text-blue-500" />,
      fees: 2.0,
      processingTime: 'Instant',
      description: 'Bayar dengan saldo DANA'
    },
    {
      id: 'gopay',
      name: 'GoPay',
      type: 'ewallet',
      icon: <Smartphone size={24} className="text-green-600" />,
      fees: 2.0,
      processingTime: 'Instant',
      description: 'Bayar dengan saldo GoPay'
    },
    {
      id: 'shopeepay',
      name: 'ShopeePay',
      type: 'ewallet',
      icon: <Wallet size={24} className="text-orange-600" />,
      fees: 2.0,
      processingTime: 'Instant',
      description: 'Bayar dengan saldo ShopeePay'
    },
    {
      id: 'bca',
      name: 'BCA Virtual Account',
      type: 'bank',
      icon: <Building2 size={24} className="text-blue-700" />,
      fees: 4000,
      processingTime: '1-5 minutes',
      description: 'Transfer ke Virtual Account BCA'
    },
    {
      id: 'bni',
      name: 'BNI Virtual Account',
      type: 'bank',
      icon: <Building2 size={24} className="text-orange-700" />,
      fees: 4000,
      processingTime: '1-5 minutes',
      description: 'Transfer ke Virtual Account BNI'
    },
    {
      id: 'bri',
      name: 'BRI Virtual Account',
      type: 'bank',
      icon: <Building2 size={24} className="text-blue-800" />,
      fees: 4000,
      processingTime: '1-5 minutes',
      description: 'Transfer ke Virtual Account BRI'
    },
    {
      id: 'mandiri',
      name: 'Mandiri Virtual Account',
      type: 'bank',
      icon: <Building2 size={24} className="text-yellow-600" />,
      fees: 4000,
      processingTime: '1-5 minutes',
      description: 'Transfer ke Virtual Account Mandiri'
    },
    {
      id: 'cc',
      name: 'Credit/Debit Card',
      type: 'card',
      icon: <CreditCard size={24} className="text-gray-700" />,
      fees: 2.9,
      processingTime: 'Instant',
      description: 'Visa, MasterCard, JCB'
    }
  ];

  const calculateTotal = (method: PaymentMethod) => {
    const fee = method.type === 'bank' ? method.fees : (amount * method.fees / 100);
    return amount + fee;
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (paymentStatus === 'processing' && countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [paymentStatus, countdown]);

  const handlePayment = async (methodId: string) => {
    setPaymentStatus('processing');
    setSelectedMethod(methodId);

    try {
      // Simulate Xendit API call
      const response = await fetch('/api/v1/payments/xendit/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount,
          orderId,
          customerEmail,
          paymentMethod: methodId,
          metadata: {
            integration: 'n8n_automation'
          }
        }),
      });

      const data = await response.json();

      if (data.success) {
        setQrCode(data.qrCode);
        setPaymentUrl(data.paymentUrl);
        
        // Trigger n8n workflow
        await fetch('/api/v1/integrations/n8n/payment-created', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            orderId,
            paymentMethod: methodId,
            amount,
            webhookUrl: data.webhookUrl
          }),
        });

        // Start payment monitoring
        monitorPaymentStatus(data.paymentId);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      setPaymentStatus('failed');
      onError(error instanceof Error ? error.message : 'Payment failed');
    }
  };

  const monitorPaymentStatus = async (paymentId: string) => {
    const checkStatus = async () => {
      try {
        const response = await fetch(`/api/v1/payments/${paymentId}/status`);
        const data = await response.json();

        if (data.status === 'PAID') {
          setPaymentStatus('success');
          onSuccess(data);
          
          // Trigger Make.com scenario
          await fetch('/api/v1/integrations/make/payment-success', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              orderId,
              paymentId,
              amount,
              timestamp: new Date().toISOString()
            }),
          });
        } else if (data.status === 'EXPIRED' || data.status === 'FAILED') {
          setPaymentStatus('failed');
          onError('Payment expired or failed');
        } else {
          // Continue monitoring
          setTimeout(checkStatus, 3000);
        }
      } catch (error) {
        setTimeout(checkStatus, 5000);
      }
    };

    checkStatus();
  };

  const formatCountdown = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (paymentStatus === 'processing') {
    const method = paymentMethods.find(m => m.id === selectedMethod);
    
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            {method?.icon}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Menunggu Pembayaran
          </h2>
          <p className="text-gray-600">
            Bayar dengan {method?.name}
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-center text-red-600 mb-2">
            <Clock size={20} className="mr-2" />
            <span className="font-bold text-xl">{formatCountdown(countdown)}</span>
          </div>
          <p className="text-sm text-red-600 text-center">
            Waktu pembayaran tersisa
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 mb-6">
          <div className="text-center mb-4">
            <p className="text-sm text-gray-600 mb-1">Total Pembayaran</p>
            <p className="text-3xl font-bold text-gray-900">
              {formatCurrency(calculateTotal(method!))}
            </p>
          </div>

          {qrCode && (
            <div className="bg-white rounded-2xl p-4 mb-4">
              <img src={qrCode} alt="QR Code" className="w-48 h-48 mx-auto" />
              <p className="text-sm text-gray-600 text-center mt-2">
                Scan QR Code dengan aplikasi pembayaran
              </p>
            </div>
          )}

          {paymentUrl && (
            <button
              onClick={() => window.open(paymentUrl, '_blank')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-2xl font-semibold transition-colors"
            >
              Buka Aplikasi Pembayaran
            </button>
          )}
        </div>

        <div className="text-center">
          <button
            onClick={() => setPaymentStatus('idle')}
            className="text-gray-600 hover:text-gray-800 font-medium"
          >
            Pilih Metode Lain
          </button>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'success') {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Pembayaran Berhasil!
        </h2>
        <p className="text-gray-600 mb-6">
          Terima kasih! Pembayaran Anda telah berhasil diproses.
        </p>
        <div className="bg-green-50 rounded-2xl p-4">
          <p className="text-sm text-green-800">
            Order ID: {orderId}
          </p>
          <p className="text-lg font-bold text-green-900">
            {formatCurrency(amount)}
          </p>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'failed') {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle size={40} className="text-red-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Pembayaran Gagal
        </h2>
        <p className="text-gray-600 mb-6">
          Terjadi kesalahan dalam proses pembayaran. Silakan coba lagi.
        </p>
        <button
          onClick={() => setPaymentStatus('idle')}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-2xl font-semibold transition-colors"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  // Payment method selection
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Pilih Metode Pembayaran
        </h2>
        <p className="text-gray-600">
          Total: {formatCurrency(amount)}
        </p>
      </div>

      <div className="space-y-4">
        {paymentMethods.map((method) => {
          const total = calculateTotal(method);
          const fee = total - amount;

          return (
            <button
              key={method.id}
              onClick={() => handlePayment(method.id)}
              className="w-full p-4 border-2 border-gray-200 hover:border-blue-500 rounded-2xl transition-all hover:shadow-lg group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-50 group-hover:bg-blue-50 rounded-xl flex items-center justify-center transition-colors">
                    {method.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">{method.name}</h3>
                    <p className="text-sm text-gray-600">{method.description}</p>
                    <p className="text-xs text-gray-500">
                      Processing: {method.processingTime}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">
                    {formatCurrency(total)}
                  </p>
                  {fee > 0 && (
                    <p className="text-xs text-gray-500">
                      +{formatCurrency(fee)} fee
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">
          🔒 Pembayaran Aman dengan Xendit
        </h4>
        <p className="text-sm text-blue-800">
          Data Anda dilindungi dengan enkripsi SSL 256-bit. 
          Pembayaran diproses secara otomatis dengan notifikasi real-time.
        </p>
      </div>
    </div>
  );
};