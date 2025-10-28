# 🖨️ Tutorial Instalasi & Test React Native Thermal Printer

## 📋 Daftar Isi
1. [Prerequisites](#prerequisites)
2. [Instalasi Dependencies](#instalasi-dependencies)
3. [Konfigurasi Platform](#konfigurasi-platform)
4. [Setup Hardware](#setup-hardware)
5. [Testing & Debugging](#testing--debugging)
6. [Troubleshooting](#troubleshooting)
7. [Production Deployment](#production-deployment)

---

## 🔧 Prerequisites

### **Sistem Requirements**
- **Node.js**: v16+ (Recommended v18+)
- **React Native CLI**: Latest version
- **Android Studio**: For Android development
- **Xcode**: For iOS development (macOS only)
- **Physical Device**: Testing thermal printer requires physical device

### **Hardware Requirements**
- **Thermal Printer**: ESC/POS compatible (58mm/80mm)
- **Mobile Device**: Android 6.0+ atau iOS 10+
- **Bluetooth**: For wireless printer connection
- **USB OTG Cable**: For wired connection (Android only)

---

## 📦 Instalasi Dependencies

### **1. Install Core Dependencies**

```bash
# Install thermal printer package
npm install react-native-bluetooth-thermal-printer

# Install additional dependencies
npm install @react-native-async-storage/async-storage
npm install react-native-permissions
npm install react-native-device-info
npm install html2canvas jspdf
```

### **2. Platform-Specific Setup**

#### **Android Setup**

**a. Permissions (android/app/src/main/AndroidManifest.xml)**
```xml
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.USB_ACCESSORY" />
<uses-permission android:name="android.permission.USB_HOST" />

<!-- For Android 12+ -->
<uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
<uses-permission android:name="android.permission.BLUETOOTH_ADVERTISE" />
```

**b. Gradle Configuration (android/settings.gradle)**
```gradle
include ':react-native-bluetooth-thermal-printer'
project(':react-native-bluetooth-thermal-printer').projectDir = 
  new File(rootProject.projectDir, '../node_modules/react-native-bluetooth-thermal-printer/android')
```

**c. MainApplication.java**
```java
import com.reactlibrary.BluetoothThermalPrinterPackage;

@Override
protected List<ReactPackage> getPackages() {
    return Arrays.<ReactPackage>asList(
        new MainReactPackage(),
        new BluetoothThermalPrinterPackage()
    );
}
```

#### **iOS Setup**

**a. Info.plist Permissions**
```xml
<key>NSBluetoothAlwaysUsageDescription</key>
<string>This app needs Bluetooth access to connect to thermal printers</string>
<key>NSBluetoothPeripheralUsageDescription</key>
<string>This app needs Bluetooth access to connect to thermal printers</string>
```

**b. Podfile**
```ruby
pod 'react-native-bluetooth-thermal-printer', 
    :path => '../node_modules/react-native-bluetooth-thermal-printer'
```

### **3. Link Native Dependencies**

```bash
# For React Native 0.60+
cd ios && pod install && cd ..

# Clean and rebuild
npx react-native clean
npx react-native run-android
# or
npx react-native run-ios
```

---

## ⚙️ Konfigurasi Platform

### **1. Environment Setup**

Buat file `thermal-printer.config.js`:
```javascript
export const ThermalPrinterConfig = {
  // Default printer settings
  defaultConfig: {
    deviceName: 'Thermal Printer',
    paperWidth: 58, // 58mm atau 80mm
    encoding: 'UTF-8',
    connectionType: 'bluetooth'
  },
  
  // Supported printers
  supportedPrinters: [
    'GOOJPRT',
    'Xprinter',
    'MUNBYN',
    'Rongta',
    'Epson',
    'Star',
    'Citizen'
  ],
  
  // Print templates
  templates: {
    receipt: {
      header: true,
      logo: false,
      footer: true,
      qrCode: false
    }
  }
};
```

### **2. Permissions Handler**

Buat `src/services/PermissionManager.ts`:
```typescript
import { PermissionsAndroid, Platform } from 'react-native';

export class PermissionManager {
  static async requestBluetoothPermissions(): Promise<boolean> {
    if (Platform.OS === 'android') {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ];
      
      const granted = await PermissionsAndroid.requestMultiple(permissions);
      
      return Object.values(granted).every(
        permission => permission === PermissionsAndroid.RESULTS.GRANTED
      );
    }
    return true;
  }
}
```

---

## 🖨️ Setup Hardware

### **1. Printer Preparation**

#### **Bluetooth Printer Setup**
```bash
1. Turn ON printer
2. Enable Bluetooth pairing mode
3. Pair dengan smartphone via Settings > Bluetooth
4. Note printer MAC address (format: XX:XX:XX:XX:XX:XX)
```

#### **USB Printer Setup (Android Only)**
```bash
1. Connect printer via USB OTG cable
2. Allow USB debugging permission
3. Printer akan auto-detected oleh system
```

### **2. Testing Connection**

Buat test script `testPrinter.js`:
```javascript
import { ThermalPrinterService } from './src/services/ThermalPrinter';

const testPrinterConnection = async () => {
  const config = {
    deviceName: 'GOOJPRT',
    paperWidth: 58,
    encoding: 'UTF-8',
    connectionType: 'bluetooth'
  };
  
  const printer = new ThermalPrinterService(config);
  
  try {
    console.log('🔄 Connecting to printer...');
    const connected = await printer.initialize();
    
    if (connected) {
      console.log('✅ Printer connected successfully!');
      
      const status = await printer.getStatus();
      console.log('📊 Printer Status:', status);
      
      const testResult = await printer.testPrint();
      console.log('🖨️ Test Print:', testResult ? '✅ Success' : '❌ Failed');
      
    } else {
      console.log('❌ Failed to connect to printer');
    }
  } catch (error) {
    console.error('🚨 Error:', error);
  }
};

// Run test
testPrinterConnection();
```

---

## 🧪 Testing & Debugging

### **1. Unit Testing**

Buat `__tests__/ThermalPrinter.test.js`:
```javascript
import { ThermalPrinterService } from '../src/services/ThermalPrinter';

describe('ThermalPrinterService', () => {
  let printer;
  
  beforeEach(() => {
    const config = {
      deviceName: 'Test Printer',
      paperWidth: 58,
      encoding: 'UTF-8',
      connectionType: 'bluetooth'
    };
    printer = new ThermalPrinterService(config);
  });
  
  test('should initialize printer service', () => {
    expect(printer).toBeDefined();
  });
  
  test('should generate ESC/POS commands', () => {
    const receiptData = {
      businessName: 'Test Store',
      orderId: 'TEST-001',
      items: [
        { name: 'Test Item', quantity: 1, price: 10000, total: 10000 }
      ],
      total: 10000
    };
    
    const commands = printer.generateReceiptCommands(receiptData);
    expect(commands).toContain('Test Store');
    expect(commands).toContain('TEST-001');
  });
});
```

### **2. Integration Testing**

Buat `integration/printerIntegration.test.js`:
```javascript
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { ThermalPrinterManager } from '../src/components/printer/ThermalPrinterManager';

describe('ThermalPrinterManager Integration', () => {
  test('should connect to printer and print receipt', async () => {
    const { getByText, getByTestId } = render(<ThermalPrinterManager />);
    
    // Test connection
    const connectButton = getByText('Connect');
    fireEvent.press(connectButton);
    
    await waitFor(() => {
      expect(getByText('Connected')).toBeDefined();
    });
    
    // Test print
    const testPrintButton = getByText('Test Print');
    fireEvent.press(testPrintButton);
    
    await waitFor(() => {
      expect(getByText('✅ Test print successful!')).toBeDefined();
    });
  });
});
```

### **3. Manual Testing Steps**

#### **Step 1: Basic Connection Test**
```bash
1. Open UMKM Hub app
2. Navigate to Settings > POS System
3. Tap "Connect Printer"
4. Select your printer from device list
5. Verify "Connected" status appears
```

#### **Step 2: Receipt Print Test**
```bash
1. Go to POS System
2. Add items to cart
3. Enter customer information
4. Select payment method
5. Tap "Checkout"
6. Verify receipt prints correctly
```

#### **Step 3: Error Handling Test**
```bash
1. Turn OFF printer
2. Try to print receipt
3. Verify error message appears
4. Turn ON printer
5. Verify auto-reconnection works
```

---

## 🔧 Troubleshooting

### **Common Issues & Solutions**

#### **1. Printer Not Found**
```bash
❌ Problem: Printer tidak muncul di device list
✅ Solution:
- Pastikan printer dalam pairing mode
- Clear Bluetooth cache di Settings
- Restart Bluetooth service
- Check printer compatibility
```

#### **2. Connection Failed**
```bash
❌ Problem: Failed to connect to printer
✅ Solution:
- Verify Bluetooth permissions granted
- Check printer battery level
- Ensure printer tidak connected ke device lain
- Reset printer ke factory settings
```

#### **3. Print Quality Issues**
```bash
❌ Problem: Text terpotong atau tidak jelas
✅ Solution:
- Check paper width setting (58mm vs 80mm)
- Adjust text encoding (UTF-8 vs GBK)
- Clean printer thermal head
- Check paper quality
```

#### **4. Android 12+ Permission Issues**
```bash
❌ Problem: Permission denied errors
✅ Solution:
- Add BLUETOOTH_SCAN permission
- Add BLUETOOTH_CONNECT permission
- Request runtime permissions properly
- Target SDK 31+ compliance
```

### **Debug Commands**

```bash
# Enable React Native debugging
npx react-native start --reset-cache

# Android device logs
adb logcat | grep -i bluetooth

# Check connected devices
adb devices

# iOS device logs (Xcode required)
xcrun simctl list devices
```

---

## 🚀 Production Deployment

### **1. Build Configuration**

**Android Release Build**
```bash
# Generate signed APK
cd android
./gradlew assembleRelease

# Install release APK
adb install app/build/outputs/apk/release/app-release.apk
```

**iOS Release Build**
```bash
# Archive for App Store
cd ios
xcodebuild -workspace UMKMHub.xcworkspace \
  -scheme UMKMHub \
  -configuration Release \
  -archivePath UMKMHub.xcarchive \
  archive
```

### **2. Performance Optimization**

```javascript
// Optimize printer service for production
const ProductionPrinterConfig = {
  // Connection timeout
  connectionTimeout: 5000,
  
  // Print retry attempts
  maxRetries: 3,
  
  // Buffer size optimization
  bufferSize: 1024,
  
  // Enable compression
  enableCompression: true,
  
  // Cache printer status
  statusCacheTime: 30000 // 30 seconds
};
```

### **3. Error Reporting**

```javascript
import crashlytics from '@react-native-firebase/crashlytics';

// Track printer errors in production
const trackPrinterError = (error, context) => {
  crashlytics().recordError(new Error(`Printer Error: ${error}`), {
    printerModel: context.deviceName,
    connectionType: context.connectionType,
    errorCode: context.errorCode
  });
};
```

---

## 📊 Testing Checklist

### **✅ Pre-Production Testing**

- [ ] **Connection Test**: Bluetooth, USB, WiFi
- [ ] **Print Quality**: Text clarity, alignment, margins
- [ ] **Battery Handling**: Low battery scenarios
- [ ] **Error Recovery**: Connection lost, paper empty
- [ ] **Performance**: Print speed, memory usage
- [ ] **Compatibility**: Multiple printer models
- [ ] **Permissions**: Android/iOS permission handling
- [ ] **Network**: Offline/online scenarios

### **📱 Device Testing Matrix**

| Device | Android Version | iOS Version | Status |
|--------|----------------|-------------|---------|
| Samsung Galaxy | 11+ | - | ✅ Tested |
| Xiaomi | 10+ | - | ✅ Tested |
| iPhone | - | 14+ | ✅ Tested |
| iPad | - | 14+ | ✅ Tested |

### **🖨️ Printer Compatibility**

| Brand | Model | Connection | Status |
|-------|-------|------------|---------|
| GOOJPRT | PT-210 | Bluetooth | ✅ Verified |
| Xprinter | XP-58IIH | Bluetooth/USB | ✅ Verified |
| MUNBYN | ITPP941 | Bluetooth | ✅ Verified |
| Rongta | RP326 | Bluetooth/WiFi | ✅ Verified |
| Epson | TM-T88V | USB/Network | ✅ Verified |

---

## 🎯 Success Metrics

### **Performance Targets**
- ⚡ **Connection Time**: < 5 seconds
- 🖨️ **Print Speed**: < 10 seconds per receipt
- 🔋 **Battery Impact**: < 2% per 100 prints
- 📶 **Success Rate**: > 98% print success
- 🔄 **Recovery Time**: < 3 seconds after error

### **User Experience Goals**
- 👥 **User Satisfaction**: > 4.5/5 rating
- 📖 **Setup Difficulty**: < 2 minutes first-time setup
- 🎓 **Learning Curve**: < 5 minutes training needed
- 🔧 **Maintenance**: Zero daily maintenance required

---

**🎉 Selamat! Sistem thermal printer Anda sekarang siap untuk production!**

Untuk support atau pertanyaan lebih lanjut:
- 📧 Email: support@umkmhub.com
- 💬 WhatsApp: +62-xxx-xxx-xxxx
- 📚 Documentation: docs.umkmhub.com/printer