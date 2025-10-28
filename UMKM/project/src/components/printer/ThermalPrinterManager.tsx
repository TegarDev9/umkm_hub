import React, { useState, useEffect } from 'react';
import { 
  Printer, 
  Usb, 
  Bluetooth, 
  Wifi, 
  Settings, 
  TestTube, 
  CheckCircle, 
  AlertCircle, 
  XCircle,
  Play,
  Power,
  Activity
} from 'lucide-react';
import { ThermalPrinterWeb, type PrinterConfig, type ReceiptData } from '../../services/ThermalPrinterWeb';

interface ThermalPrinterManagerProps {
  onPrintComplete?: (success: boolean) => void;
  receiptData?: ReceiptData;
}

export const ThermalPrinterManager: React.FC<ThermalPrinterManagerProps> = ({ 
  onPrintComplete, 
  receiptData 
}) => {
  const [printer, setPrinter] = useState<ThermalPrinterWeb | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [printerStatus, setPrinterStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<string[]>([]);
  const [availableDevices, setAvailableDevices] = useState<any[]>([]);

  const [config, setConfig] = useState<PrinterConfig>({
    type: 'usb',
    deviceName: 'Thermal Printer',
    paperWidth: 58,
    encoding: 'UTF8'
  });

  useEffect(() => {
    loadAvailableDevices();
    return () => {
      if (printer) {
        printer.disconnect();
      }
    };
  }, []);

  const loadAvailableDevices = async () => {
    try {
      const devices = await ThermalPrinterWeb.getSupportedDevices();
      setAvailableDevices(devices);
    } catch (error) {
      console.error('Failed to load devices:', error);
    }
  };

  const handleConnect = async () => {
    setLoading(true);
    try {
      const printerInstance = new ThermalPrinterWeb(config);
      const connected = await printerInstance.initialize();
      
      if (connected) {
        setPrinter(printerInstance);
        setIsConnected(true);
        
        const status = await printerInstance.getStatus();
        setPrinterStatus(status);
        
        setTestResults(prev => [...prev, `✅ Connected to ${config.deviceName || config.type} printer`]);
      } else {
        setTestResults(prev => [...prev, `❌ Failed to connect to printer`]);
      }
    } catch (error) {
      console.error('Connection error:', error);
      setTestResults(prev => [...prev, `❌ Connection error: ${error.message}`]);
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async () => {
    if (printer) {
      await printer.disconnect();
      setPrinter(null);
      setIsConnected(false);
      setPrinterStatus(null);
      setTestResults(prev => [...prev, '🔌 Printer disconnected']);
    }
  };

  const handleTestPrint = async () => {
    if (!printer) return;
    
    setLoading(true);
    try {
      const success = await printer.testPrint();
      
      if (success) {
        setTestResults(prev => [...prev, '✅ Test print completed successfully!']);
        if (onPrintComplete) onPrintComplete(success);
      } else {
        setTestResults(prev => [...prev, '❌ Test print failed']);
      }
    } catch (error) {
      console.error('Test print error:', error);
      setTestResults(prev => [...prev, `❌ Test print error: ${error.message}`]);
    } finally {
      setLoading(false);
    }
  };

  const handlePrintReceipt = async () => {
    if (!printer || !receiptData) return;
    
    setLoading(true);
    try {
      const success = await printer.printReceipt(receiptData);
      
      if (success) {
        setTestResults(prev => [...prev, `✅ Receipt printed: ${receiptData.orderId}`]);
        if (onPrintComplete) onPrintComplete(success);
      } else {
        setTestResults(prev => [...prev, '❌ Receipt print failed']);
      }
    } catch (error) {
      console.error('Print receipt error:', error);
      setTestResults(prev => [...prev, `❌ Print error: ${error.message}`]);
    } finally {
      setLoading(false);
    }
  };

  const getConnectionIcon = () => {
    switch (config.type) {
      case 'usb': return <Usb size={20} className="text-blue-600" />;
      case 'serial': return <Printer size={20} className="text-purple-600" />;
      case 'network': return <Wifi size={20} className="text-green-600" />;
      case 'bluetooth': return <Bluetooth size={20} className="text-cyan-600" />;
      default: return <Printer size={20} className="text-gray-600" />;
    }
  };

  const getStatusIcon = () => {
    if (loading) return <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>;
    if (isConnected) return <CheckCircle size={20} className="text-green-500" />;
    return <XCircle size={20} className="text-red-500" />;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-700 rounded-xl flex items-center justify-center shadow-lg">
            <Printer size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Thermal Printer</h2>
            <p className="text-sm text-gray-500">React Web Compatible</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <span className={`text-sm font-medium ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      {/* Connection Type Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { type: 'usb', label: 'USB', icon: Usb, color: 'blue' },
          { type: 'serial', label: 'Serial', icon: Printer, color: 'purple' },
          { type: 'network', label: 'Network', icon: Wifi, color: 'green' },
          { type: 'bluetooth', label: 'Bluetooth', icon: Bluetooth, color: 'cyan' }
        ].map(({ type, label, icon: Icon, color }) => (
          <button
            key={type}
            onClick={() => setConfig(prev => ({ ...prev, type: type as any }))}
            className={`p-4 rounded-xl border-2 transition-all ${
              config.type === type
                ? `border-${color}-500 bg-${color}-50 shadow-md`
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Icon size={24} className={`mx-auto mb-2 text-${color}-600`} />
            <div className="text-sm font-medium text-gray-900">{label}</div>
            {config.type === type && (
              <div className={`text-xs text-${color}-600 font-medium mt-1`}>Selected</div>
            )}
          </button>
        ))}
      </div>

      {/* Configuration Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Device Name
          </label>
          <input
            type="text"
            value={config.deviceName || ''}
            onChange={(e) => setConfig(prev => ({ ...prev, deviceName: e.target.value }))}
            placeholder="Thermal Printer"
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Paper Width
          </label>
          <select
            value={config.paperWidth}
            onChange={(e) => setConfig(prev => ({ ...prev, paperWidth: parseInt(e.target.value) }))}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value={58}>58mm</option>
            <option value={80}>80mm</option>
            <option value={112}>112mm</option>
          </select>
        </div>

        {config.type === 'network' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Network Address
              </label>
              <input
                type="text"
                value={config.networkAddress || ''}
                onChange={(e) => setConfig(prev => ({ ...prev, networkAddress: e.target.value }))}
                placeholder="192.168.1.100"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Port
              </label>
              <input
                type="number"
                value={config.networkPort || 9100}
                onChange={(e) => setConfig(prev => ({ ...prev, networkPort: parseInt(e.target.value) }))}
                placeholder="9100"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </>
        )}
      </div>

      {/* Available Devices */}
      {availableDevices.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Available Devices</h4>
          <div className="space-y-2">
            {availableDevices.map((device, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-3">
                  {getConnectionIcon()}
                  <div>
                    <div className="font-medium text-gray-900">{device.name}</div>
                    <div className="text-sm text-gray-500">{device.type.toUpperCase()}</div>
                  </div>
                </div>
                <button
                  onClick={() => setConfig(prev => ({
                    ...prev,
                    type: device.type,
                    deviceName: device.name,
                    vendorId: device.vendorId,
                    productId: device.productId
                  }))}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Select
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Connection Controls */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={handleConnect}
          disabled={loading || isConnected}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-colors ${
            isConnected 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          <Power size={16} />
          <span>Connect</span>
        </button>
        
        <button
          onClick={handleDisconnect}
          disabled={loading || !isConnected}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-colors ${
            !isConnected 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          <XCircle size={16} />
          <span>Disconnect</span>
        </button>
        
        <button
          onClick={handleTestPrint}
          disabled={loading || !isConnected}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-colors ${
            !isConnected 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          <TestTube size={16} />
          <span>Test Print</span>
        </button>

        {receiptData && (
          <button
            onClick={handlePrintReceipt}
            disabled={loading || !isConnected}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-colors ${
              !isConnected 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            <Printer size={16} />
            <span>Print Receipt</span>
          </button>
        )}
      </div>

      {/* Printer Status */}
      {printerStatus && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
          <h4 className="font-semibold text-green-800 mb-3 flex items-center">
            <Activity size={16} className="mr-2" />
            Printer Status
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle size={14} className="text-green-600" />
              <span className="text-green-700">
                {printerStatus.isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-600">Paper:</span>
              <span className="text-green-800 font-medium">
                {printerStatus.paperStatus === 'ok' ? '✅ OK' : 
                 printerStatus.paperStatus === 'low' ? '⚠️ Low' : '❌ Empty'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-600">Status:</span>
              <span className="text-green-800 font-medium capitalize">
                {printerStatus.printerStatus}
              </span>
            </div>
            {printerStatus.temperature && (
              <div className="flex items-center space-x-2">
                <span className="text-green-600">Temp:</span>
                <span className="text-green-800 font-medium">
                  {printerStatus.temperature.toFixed(1)}°C
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Test Results */}
      {testResults.length > 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-800">Test Results</h4>
            <button
              onClick={() => setTestResults([])}
              className="text-gray-500 hover:text-gray-700 text-sm"
            >
              Clear
            </button>
          </div>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {testResults.slice(-10).map((result, index) => (
              <div key={index} className="text-sm font-mono bg-white p-2 rounded border">
                <div>{result}</div>
                <div className="text-xs text-gray-500">
                  {new Date().toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Supported Features */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="font-semibold text-blue-800 mb-3">🚀 React Web Features</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-700">
          <div className="flex items-center">
            <CheckCircle size={12} className="mr-2 text-blue-600" />
            Web USB API Support
          </div>
          <div className="flex items-center">
            <CheckCircle size={12} className="mr-2 text-blue-600" />
            Web Serial API Support
          </div>
          <div className="flex items-center">
            <CheckCircle size={12} className="mr-2 text-blue-600" />
            Web Bluetooth Support
          </div>
          <div className="flex items-center">
            <CheckCircle size={12} className="mr-2 text-blue-600" />
            Network Printer Support
          </div>
          <div className="flex items-center">
            <CheckCircle size={12} className="mr-2 text-blue-600" />
            ESC/POS Commands
          </div>
          <div className="flex items-center">
            <CheckCircle size={12} className="mr-2 text-blue-600" />
            Browser Print Fallback
          </div>
          <div className="flex items-center">
            <CheckCircle size={12} className="mr-2 text-blue-600" />
            QR Code Support
          </div>
          <div className="flex items-center">
            <CheckCircle size={12} className="mr-2 text-blue-600" />
            Multi-language Support
          </div>
        </div>
      </div>
    </div>
  );
};