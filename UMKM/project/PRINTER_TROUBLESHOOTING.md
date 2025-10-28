# 🔧 Thermal Printer Troubleshooting Guide

## 🚨 Common Issues & Solutions

### **1. Printer Not Detected**

#### **Symptoms:**
- Printer tidak muncul di device list
- "No devices found" error message
- Connection timeout errors

#### **Solutions:**

**Android:**
```bash
# Check Bluetooth permissions
Settings > Apps > UMKM Hub > Permissions > Bluetooth ✅

# Clear Bluetooth cache
Settings > Apps > Bluetooth > Storage > Clear Cache

# Reset Bluetooth service
Settings > Bluetooth > Advanced > Reset Network Settings
```

**iOS:**
```bash
# Check app permissions
Settings > Privacy > Bluetooth > UMKM Hub ✅

# Reset Bluetooth module
Settings > General > Reset > Reset Network Settings
```

**General:**
- Ensure printer is in pairing mode (LED blinking)
- Check printer battery level (>20%)
- Restart Bluetooth on device
- Move closer to printer (<3 meters)

---

### **2. Connection Failed**

#### **Symptoms:**
- "Failed to connect" error
- Connection drops immediately
- Multiple connection attempts fail

#### **Solutions:**

**Check Printer Status:**
```javascript
// Test printer connection status
const status = await printer.getStatus();
console.log('Printer Status:', status);

// Expected output:
{
  isConnected: true,
  paperStatus: 'ok',
  battery: 85,
  temperature: 28
}
```

**Connection Troubleshooting:**
```bash
1. Unpair printer from Bluetooth settings
2. Turn OFF printer completely (10 seconds)
3. Turn ON printer and enter pairing mode
4. Re-pair in Bluetooth settings
5. Test connection in app
```

**Code Fix:**
```javascript
// Add connection retry logic
const connectWithRetry = async (printer, maxRetries = 3) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Connection attempt ${attempt}/${maxRetries}`);
      const connected = await printer.initialize();
      
      if (connected) {
        console.log('✅ Connected successfully');
        return true;
      }
    } catch (error) {
      console.log(`❌ Attempt ${attempt} failed: ${error.message}`);
      
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }
  }
  
  throw new Error('Connection failed after all retries');
};
```

---

### **3. Print Quality Issues**

#### **Symptoms:**
- Text terpotong (cut off)
- Characters tidak terbaca
- Spacing tidak benar
- Partial printing

#### **Solutions:**

**Paper Width Configuration:**
```javascript
// Check paper width setting
const config = {
  paperWidth: 58, // Change to 80 if using 80mm paper
  encoding: 'UTF-8',
  // ... other settings
};

// Test with different widths
const widths = [58, 80];
for (const width of widths) {
  const testConfig = { ...config, paperWidth: width };
  console.log(`Testing with ${width}mm paper...`);
  // Test print here
}
```

**Text Encoding Fix:**
```javascript
// Try different encodings
const encodings = ['UTF-8', 'GBK', 'GB18030'];

for (const encoding of encodings) {
  const config = {
    ...printerConfig,
    encoding: encoding
  };
  
  console.log(`Testing encoding: ${encoding}`);
  // Test Indonesian text
  await testPrintText("Terima kasih atas kunjungan Anda! 🙏");
}
```

**ESC/POS Command Optimization:**
```javascript
// Optimized command generation
const generateOptimizedCommands = (text) => {
  let commands = '';
  
  // Initialize printer
  commands += '\x1B\x40'; // ESC @
  
  // Set character set to Indonesian
  commands += '\x1B\x74\x00'; // ESC t 0
  
  // Set print mode
  commands += '\x1B\x21\x00'; // ESC ! 0 (normal)
  
  // Add text
  commands += text + '\n';
  
  // Feed paper
  commands += '\x1B\x64\x02'; // ESC d 2 (feed 2 lines)
  
  return commands;
};
```

---

### **4. Android 12+ Permission Issues**

#### **Symptoms:**
- "Permission denied" errors
- App crashes on printer connection
- Bluetooth scan failures

#### **Solutions:**

**Update Permissions (android/app/src/main/AndroidManifest.xml):**
```xml
<!-- Legacy Bluetooth permissions -->
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />

<!-- Android 12+ Bluetooth permissions -->
<uses-permission android:name="android.permission.BLUETOOTH_SCAN" 
                 android:usesPermissionFlags="neverForLocation" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
<uses-permission android:name="android.permission.BLUETOOTH_ADVERTISE" />

<!-- Location permission for Bluetooth discovery -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
```

**Runtime Permission Handling:**
```javascript
import { PermissionsAndroid, Platform } from 'react-native';

const requestBluetoothPermissions = async () => {
  if (Platform.OS === 'android' && Platform.Version >= 31) {
    try {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ];
      
      const granted = await PermissionsAndroid.requestMultiple(permissions);
      
      const allGranted = Object.values(granted).every(
        permission => permission === PermissionsAndroid.RESULTS.GRANTED
      );
      
      if (!allGranted) {
        throw new Error('Bluetooth permissions not granted');
      }
      
      console.log('✅ All Bluetooth permissions granted');
      return true;
      
    } catch (error) {
      console.error('❌ Permission request failed:', error);
      return false;
    }
  }
  
  return true; // iOS or older Android
};

// Use before connecting to printer
const connectPrinter = async () => {
  const hasPermissions = await requestBluetoothPermissions();
  
  if (!hasPermissions) {
    alert('Bluetooth permissions required for printer connection');
    return;
  }
  
  // Proceed with connection
  // ...
};
```

---

### **5. React Native Build Issues**

#### **Symptoms:**
- Build failures after adding thermal printer package
- Module not found errors
- Gradle build errors

#### **Solutions:**

**Android Build Fix:**
```bash
# Clean React Native cache
npx react-native start --reset-cache

# Clean Android build
cd android
./gradlew clean

# Rebuild
cd ..
npx react-native run-android
```

**Gradle Configuration (android/settings.gradle):**
```gradle
include ':react-native-bluetooth-thermal-printer'
project(':react-native-bluetooth-thermal-printer').projectDir = 
    new File(rootProject.projectDir, '../node_modules/react-native-bluetooth-thermal-printer/android')
```

**Package Linking Fix:**
```javascript
// MainApplication.java
import com.reactlibrary.BluetoothThermalPrinterPackage;

@Override
protected List<ReactPackage> getPackages() {
    return Arrays.<ReactPackage>asList(
        new MainReactPackage(),
        new BluetoothThermalPrinterPackage() // Add this line
    );
}
```

**iOS Build Fix:**
```bash
# Install CocoaPods dependencies
cd ios
pod install

# Clean iOS build
xcodebuild clean -workspace UMKMHub.xcworkspace -scheme UMKMHub

# Rebuild
cd ..
npx react-native run-ios
```

---

### **6. Performance Issues**

#### **Symptoms:**
- Slow print speed
- App becomes unresponsive
- High memory usage
- Battery drain

#### **Solutions:**

**Optimize Print Commands:**
```javascript
// Batch print commands for better performance
const optimizedPrint = async (printer, receiptData) => {
  const commands = generateAllCommands(receiptData);
  
  // Send all commands at once instead of line by line
  await printer.sendRawData(commands);
};

// Reduce command complexity
const generateLightweightCommands = (data) => {
  // Use minimal ESC/POS commands
  // Avoid excessive formatting
  // Batch similar operations
};
```

**Memory Management:**
```javascript
// Clean up printer resources
const cleanupPrinter = async (printer) => {
  try {
    await printer.disconnect();
    printer = null;
  } catch (error) {
    console.log('Cleanup error:', error);
  }
};

// Use in component unmount
useEffect(() => {
  return () => {
    cleanupPrinter(printerService);
  };
}, []);
```

**Background Processing:**
```javascript
// Move print operations to background thread
import { NativeModules } from 'react-native';

const printInBackground = async (receiptData) => {
  return new Promise((resolve, reject) => {
    NativeModules.BackgroundPrinter.printReceipt(
      receiptData,
      (error) => reject(new Error(error)),
      (success) => resolve(success)
    );
  });
};
```

---

## 🔧 Debug Tools

### **1. Bluetooth Scanner**
```javascript
const scanForPrinters = async () => {
  try {
    const devices = await BluetoothThermalPrinter.getDeviceList();
    console.log('Available devices:', devices);
    
    devices.forEach(device => {
      console.log(`Device: ${device.name} (${device.address})`);
    });
    
    return devices;
  } catch (error) {
    console.error('Scan failed:', error);
  }
};
```

### **2. Connection Tester**
```javascript
const testConnection = async (deviceAddress) => {
  const tests = [
    'Device Discovery',
    'Bluetooth Connection', 
    'Status Check',
    'Test Print',
    'Disconnection'
  ];
  
  for (const test of tests) {
    console.log(`Running: ${test}`);
    // Implement individual tests
    // Log results
  }
};
```

### **3. Print Command Debugger**
```javascript
const debugPrintCommands = (commands) => {
  console.log('Print Commands Debug:');
  console.log('Raw commands:', commands);
  console.log('Command length:', commands.length);
  console.log('Hex representation:', 
    commands.split('').map(c => 
      c.charCodeAt(0).toString(16).padStart(2, '0')
    ).join(' ')
  );
};
```

---

## 📞 Getting Help

### **Support Channels**
- 📧 **Email**: support@umkmhub.com
- 💬 **WhatsApp**: +62-xxx-xxx-xxxx
- 📚 **Documentation**: docs.umkmhub.com/printer
- 🐛 **Bug Reports**: github.com/umkmhub/issues

### **Before Contacting Support**
1. ✅ Run diagnostic test: `npm run test:printer`
2. ✅ Check printer compatibility list
3. ✅ Try with different devices/printers
4. ✅ Collect error logs and screenshots
5. ✅ Note your environment details:
   - Device model and OS version
   - Printer model and firmware
   - App version
   - Connection type used

### **Information to Include**
- Error messages (exact text)
- Steps to reproduce issue
- Device and printer specifications
- Screenshots or videos
- Diagnostic test results

---

**🎯 Most issues can be resolved by following this guide systematically. Start with the most relevant section and work through the solutions step by step.**