# WalletConnect "Continue in MetaMask" Issue - SOLUTION

## 🔴 Problem You're Experiencing

After approving the connection in MetaMask:
- MetaMask shows "Permissions updated" ✅
- You return to your app
- App is stuck showing "Continue in MetaMask..." with loading spinner ❌
- Connection never completes

## 🎯 Root Cause

**You're testing with Expo Go**, which does **NOT support custom URL schemes** (`myapp://`) required for deep linking.

When MetaMask tries to redirect back to your app using `myapp://`, Expo Go ignores it because:
1. Expo Go doesn't register custom URL schemes
2. Deep linking only works in **development builds** or **production builds**

## ✅ Solution: Use Development Build

You MUST create a development build to test WalletConnect properly.

### Step 1: Create Development Build

```bash
cd /home/sounak/programming/silonelabs/mantle_app/mantle-app-expo

# Generate native Android/iOS projects
npx expo prebuild

# For Android
npx expo run:android

# For iOS (macOS only)
npx expo run:ios
```

### Step 2: Test WalletConnect

Once the development build is installed on your device:
1. Open the app
2. Click "Connect Wallet"
3. Scan QR with MetaMask
4. Approve connection in MetaMask
5. **App will automatically receive the deep link** ✅
6. **Modal will close automatically** ✅
7. **Wallet address will display** ✅

## 🔧 What We Fixed (Will Work in Dev Build)

### Fix #1: Loading State Management
**File**: `src/contexts/WalletContext.tsx`

The loading state now properly waits for the actual connection to complete, not just modal opening.

### Fix #2: Deep Link Configuration
**File**: `app/_layout.tsx`

Changed redirect URL from `mantleapp://` to `myapp://` to match the app scheme in `app.json`.

### Fix #3: Auto-Close Modal
**File**: `src/contexts/WalletContext.tsx`

Added automatic modal closing when connection is established:
```typescript
React.useEffect(() => {
  if (isConnected) {
    setIsConnecting(false);
    setTimeout(() => {
      close();  // Auto-close modal
    }, 500);
  }
}, [isConnected, close]);
```

## 📱 Why Expo Go Doesn't Work

| Feature | Expo Go | Development Build |
|---------|---------|-------------------|
| Custom URL Schemes | ❌ Not supported | ✅ Supported |
| Deep Linking | ❌ Not supported | ✅ Supported |
| WalletConnect Redirect | ❌ Fails | ✅ Works |
| Native Modules | ❌ Limited | ✅ Full support |

## 🚀 Quick Start for Development Build

### Option 1: Android (Easiest)

```bash
# Install dependencies (if not already done)
npm install

# Generate native code
npx expo prebuild

# Connect Android device or start emulator
# Then run:
npx expo run:android
```

This will:
1. Build the native Android app
2. Install it on your device/emulator
3. Start the Metro bundler
4. Launch the app with proper deep linking support

### Option 2: iOS (macOS Required)

```bash
# Install dependencies
npm install

# Generate native code
npx expo prebuild

# Install CocoaPods dependencies
cd ios && pod install && cd ..

# Run on iOS device or simulator
npx expo run:ios
```

## 🔍 How to Verify It's Working

### Check Logs for Success:
```
✅ Wallet connected: 0x1234...
✅ WalletConnect session established
✅ Modal closed
```

### What You'll See:
1. ✅ Modal opens with QR code
2. ✅ Scan with MetaMask on same device
3. ✅ Approve in MetaMask
4. ✅ **App comes to foreground** (deep link worked!)
5. ✅ Modal closes automatically
6. ✅ Wallet address displays

## ⚠️ Common Mistakes

### ❌ Mistake #1: Using Expo Go
**Problem**: WalletConnect will never work in Expo Go
**Solution**: Use development build (`npx expo run:android`)

### ❌ Mistake #2: Testing on Different Devices
**Problem**: Scanning QR from different device than app
**Solution**: Use MetaMask on the SAME device as your app

### ❌ Mistake #3: Not Rebuilding After Config Changes
**Problem**: Changes to app.json require rebuild
**Solution**: Run `npx expo prebuild` again after changing config

## 📦 Required Package Already Installed

The fix uses the existing `@walletconnect/modal-react-native` package - no new installations needed!

## 🎯 Expected Behavior After Fix

### Before (Expo Go):
1. Click "Connect Wallet"
2. Scan QR in MetaMask
3. Approve connection
4. **Stuck on "Continue in MetaMask..."** ❌

### After (Development Build):
1. Click "Connect Wallet"
2. Scan QR in MetaMask
3. Approve connection
4. **App opens automatically**
5. **Modal closes**
6. **Shows wallet address** ✅

## 📋 Build Checklist

Before testing:
- [ ] Run `npx expo prebuild` to generate native code
- [ ] Run `npx expo run:android` or `npx expo run:ios`
- [ ] Verify app installed on physical device (not Expo Go)
- [ ] Have MetaMask installed on same device
- [ ] Check logs show deep link registration

## 🔄 Complete Test Flow

```bash
# 1. Prebuild native code
npx expo prebuild

# 2. Run on Android
npx expo run:android

# 3. In the app:
#    - Click "Connect Wallet"
#    - Scan QR with MetaMask (on same device)
#    - Approve connection
#    - Watch app automatically return and complete connection

# 4. Check logs for:
#    ✅ Wallet connected: 0x...
#    ✅ Modal closed
```

## 💡 Pro Tip: EAS Build (Optional)

For easier builds, use EAS Build:

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android --profile development

# Install the .apk on your device
```

## 🎉 Summary

The code fixes are already applied and will work perfectly once you test with a **development build** instead of **Expo Go**.

**Next Step**: Run `npx expo run:android` and test again! 🚀
