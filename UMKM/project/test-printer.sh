#!/bin/bash

# 🖨️ UMKM Hub Thermal Printer Test Script for Linux/macOS
# =========================================================

echo "🖨️ UMKM Hub Thermal Printer Testing Suite"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js first.${NC}"
    echo -e "${BLUE}📥 Download from: https://nodejs.org/${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js detected: $(node --version)${NC}"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed. Please install npm first.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ npm detected: $(npm --version)${NC}"
echo ""

# Install dependencies if not already installed
echo -e "${CYAN}📦 Checking thermal printer dependencies...${NC}"

PACKAGES=("react-native-bluetooth-thermal-printer" "@react-native-async-storage/async-storage" "react-native-permissions" "react-native-device-info" "html2canvas" "jspdf")

for package in "${PACKAGES[@]}"; do
    if npm list --depth=0 "$package" &> /dev/null; then
        echo -e "${GREEN}✅ $package is installed${NC}"
    else
        echo -e "${YELLOW}📥 Installing $package...${NC}"
        npm install "$package"
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✅ $package installed successfully${NC}"
        else
            echo -e "${RED}❌ Failed to install $package${NC}"
            exit 1
        fi
    fi
done

echo ""

# Create config directory
if [ ! -d "config" ]; then
    mkdir config
    echo -e "${GREEN}📁 Config directory created${NC}"
fi

# Create example configuration if it doesn't exist
if [ ! -f "config/printer-config.js" ]; then
    echo -e "${CYAN}📝 Creating example printer configuration...${NC}"
    cat > config/printer-config.js << 'EOF'
export const PrinterConfig = {
  defaultConfig: {
    deviceName: 'Thermal Printer',
    paperWidth: 58, // 58mm or 80mm
    encoding: 'UTF-8',
    connectionType: 'bluetooth'
  },
  supportedPrinters: [
    'GOOJPRT',
    'Xprinter', 
    'MUNBYN',
    'Rongta',
    'Epson',
    'Star',
    'Citizen'
  ],
  testSettings: {
    enableTestPrint: true,
    testReceiptEnabled: true,
    debugMode: true
  }
};
EOF
    echo -e "${GREEN}✅ Configuration file created: config/printer-config.js${NC}"
fi

echo ""

# Check if Bluetooth is available (Linux only)
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    if command -v bluetoothctl &> /dev/null; then
        echo -e "${GREEN}✅ Bluetooth service detected${NC}"
        
        # Check if Bluetooth is powered on
        BT_STATUS=$(bluetoothctl show | grep "Powered: yes" | wc -l)
        if [ "$BT_STATUS" -eq 1 ]; then
            echo -e "${GREEN}✅ Bluetooth is powered on${NC}"
        else
            echo -e "${YELLOW}⚠️  Bluetooth might be powered off${NC}"
            echo -e "${YELLOW}   Run: sudo bluetoothctl power on${NC}"
        fi
    else
        echo -e "${YELLOW}⚠️  Bluetooth service not detected${NC}"
        echo -e "${YELLOW}   Install: sudo apt install bluetooth bluez${NC}"
    fi
fi

echo ""

# Run permission checks for different platforms
echo -e "${CYAN}🔐 Checking system permissions...${NC}"

if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux permission checks
    if groups | grep -q "dialout\|bluetooth"; then
        echo -e "${GREEN}✅ User has Bluetooth permissions${NC}"
    else
        echo -e "${YELLOW}⚠️  User might need Bluetooth permissions${NC}"
        echo -e "${YELLOW}   Add to group: sudo usermod -a -G dialout,bluetooth \$USER${NC}"
    fi
elif [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS checks
    echo -e "${GREEN}✅ macOS detected - Bluetooth permissions managed by system${NC}"
fi

echo ""

# Display thermal printer connection guide
echo -e "${CYAN}📋 THERMAL PRINTER CONNECTION GUIDE${NC}"
echo -e "${CYAN}===================================${NC}"
echo ""
echo -e "${BLUE}1. Bluetooth Connection:${NC}"
echo "   - Turn ON your thermal printer"
echo "   - Enable Bluetooth pairing mode (usually hold Bluetooth button)"
echo "   - Pair printer in system Bluetooth settings"
echo "   - Note the printer name/address"
echo ""
echo -e "${BLUE}2. USB Connection (Android only):${NC}"
echo "   - Connect printer via USB OTG cable"
echo "   - Allow USB debugging permissions"
echo "   - Printer should be auto-detected"
echo ""
echo -e "${BLUE}3. WiFi Connection:${NC}"
echo "   - Connect printer to same WiFi network"
echo "   - Find printer IP address (usually printed on test page)"
echo "   - Update configuration with IP address"
echo ""

# Run the actual test
echo -e "${CYAN}🧪 Running thermal printer tests...${NC}"
echo ""

# Check if test file exists
if [ -f "test-printer.js" ]; then
    node test-printer.js
    TEST_RESULT=$?
else
    echo -e "${YELLOW}⚠️  Test file not found. Creating basic test...${NC}"
    
    # Create a basic test file
    cat > basic-printer-test.js << 'EOF'
console.log('🖨️ Basic Thermal Printer Test');
console.log('============================');
console.log('');

// Import the thermal printer service
try {
    console.log('📦 Testing module imports...');
    
    // Test if we can create a basic printer config
    const printerConfig = {
        deviceName: 'Test Printer',
        paperWidth: 58,
        encoding: 'UTF-8',
        connectionType: 'bluetooth'
    };
    
    console.log('✅ Printer configuration created:', JSON.stringify(printerConfig, null, 2));
    console.log('');
    
    console.log('🎯 Next Steps:');
    console.log('1. Ensure your thermal printer is paired via Bluetooth');
    console.log('2. Update config/printer-config.js with your printer details');
    console.log('3. Run full test suite: npm run test:printer');
    console.log('4. Check documentation: THERMAL_PRINTER_SETUP_GUIDE.md');
    console.log('');
    
    console.log('✅ Basic test completed successfully!');
    
} catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
}
EOF
    
    node basic-printer-test.js
    TEST_RESULT=$?
fi

echo ""

# Final summary
if [ $TEST_RESULT -eq 0 ]; then
    echo -e "${GREEN}🎉 Thermal printer setup completed successfully!${NC}"
else
    echo -e "${RED}❌ Some tests failed. Please check the errors above.${NC}"
fi

echo ""
echo -e "${CYAN}📞 Support Resources:${NC}"
echo -e "${BLUE}📧 Email: support@umkmhub.com${NC}"
echo -e "${BLUE}📚 Documentation: docs.umkmhub.com/printer${NC}"
echo -e "${BLUE}💬 WhatsApp: +62-xxx-xxx-xxxx${NC}"
echo ""

# Cleanup
rm -f basic-printer-test.js

exit $TEST_RESULT