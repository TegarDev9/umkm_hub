@echo off
echo 🖨️ UMKM Hub Thermal Printer Setup Script
echo ==========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo 📥 Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js detected
echo.

REM Install dependencies
echo 📦 Installing thermal printer dependencies...
echo.

call npm install react-native-bluetooth-thermal-printer
call npm install @react-native-async-storage/async-storage
call npm install react-native-permissions
call npm install react-native-device-info
call npm install html2canvas jspdf

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!
echo.

REM Create config directory
if not exist "config\" mkdir config
echo 📁 Config directory created

REM Copy example configuration
echo 📝 Creating example printer configuration...
echo export const PrinterConfig = { > config\printer-config.js
echo   defaultConfig: { >> config\printer-config.js
echo     deviceName: 'Thermal Printer', >> config\printer-config.js
echo     paperWidth: 58, >> config\printer-config.js
echo     encoding: 'UTF-8', >> config\printer-config.js
echo     connectionType: 'bluetooth' >> config\printer-config.js
echo   } >> config\printer-config.js
echo }; >> config\printer-config.js

echo ✅ Configuration file created: config\printer-config.js
echo.

REM Run test suite
echo 🧪 Running thermal printer tests...
echo.
call node test-printer.js

echo.
echo 🎉 Setup completed successfully!
echo.
echo 📋 Next Steps:
echo 1. Pair your thermal printer via Bluetooth
echo 2. Update config\printer-config.js with your printer details
echo 3. Run: npm run test:printer
echo 4. Check the documentation: THERMAL_PRINTER_SETUP_GUIDE.md
echo.
echo 📞 Support: support@umkmhub.com
echo 📚 Docs: docs.umkmhub.com/printer
echo.
pause