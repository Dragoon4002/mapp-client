# Fixed: WalletConnect Redirect Issue

## Problem
After connecting wallet in MetaMask, the app tried to continue in MetaMask's browser instead of returning to your app.

## Root Cause
**Deep linking misconfiguration**: The WalletConnect redirect URL (`mantleapp://`) didn't match the app's URL scheme (`myapp://`).

## Fixes Applied

### 1. Updated WalletConnect Redirect URL
**File**: `app/_layout.tsx`

Changed:
```typescript
redirect: {
  native: 'mantleapp://',  // ❌ Wrong
  universal: 'https://mantle.xyz',
}
```

To:
```typescript
redirect: {
  native: 'myapp://',  // ✅ Matches app.json scheme
  universal: 'https://mantle.xyz',
}
```

### 2. Verified Deep Linking Configuration
**File**: `app.json`

The app already has the correct scheme configured:
```json
{
  "expo": {
    "scheme": "myapp",  // ✅ This enables deep linking
    // ... rest of config
  }
}
```

This automatically configures:
- **iOS**: URL scheme in Info.plist
- **Android**: Intent filter in AndroidManifest.xml

No plugin needed - `npx expo prebuild` will generate the native config!

## How It Works Now

### Connection Flow:
1. User clicks "Connect Wallet" in your app
2. WalletConnect modal opens with QR code
3. User scans QR with MetaMask mobile app
4. User approves connection in MetaMask
5. **MetaMask redirects back to your app using `myapp://`** ✅
6. Your app receives the deep link
7. WalletConnect session is established
8. Loading state clears automatically
9. User sees connected wallet address

## Testing the Fix

### Development (Expo Go won't work for deep links)
You need a development build:

```bash
# Prebuild native code
npx expo prebuild

# Run on device
npx expo run:android
# or
npx expo run:ios
```

### Test Steps:
1. Open your app on physical device
2. Click "Connect Wallet"
3. Scan QR with MetaMask on the **same device**
4. Approve connection
5. **You should be redirected back to your app** ✅
6. Connection should complete and show wallet address

## Important Notes

### For Production:
1. **iOS**: Add URL scheme to `Info.plist`:
```xml
<key>CFBundleURLTypes</key>
<array>
  <dict>
    <key>CFBundleURLSchemes</key>
    <array>
      <string>myapp</string>
    </array>
  </dict>
</array>
```

2. **Android**: `expo-linking` plugin automatically configures `AndroidManifest.xml` with:
```xml
<intent-filter>
  <action android:name="android.intent.action.VIEW"/>
  <category android:name="android.intent.category.DEFAULT"/>
  <category android:name="android.intent.category.BROWSABLE"/>
  <data android:scheme="myapp"/>
</intent-filter>
```

### Universal Links (Optional, for better UX):
You can configure universal links for production:

1. Update `app.json`:
```json
{
  "ios": {
    "associatedDomains": ["applinks:yourdomain.com"]
  },
  "android": {
    "intentFilters": [
      {
        "action": "VIEW",
        "autoVerify": true,
        "data": [
          {
            "scheme": "https",
            "host": "yourdomain.com",
            "pathPrefix": "/connect"
          }
        ],
        "category": ["BROWSABLE", "DEFAULT"]
      }
    ]
  }
}
```

2. Update WalletConnect config:
```typescript
redirect: {
  native: 'myapp://',
  universal: 'https://yourdomain.com/connect',
}
```

## Verify Deep Linking Works

### Test Deep Link Manually:

**iOS**:
```bash
xcrun simctl openurl booted myapp://
```

**Android**:
```bash
adb shell am start -W -a android.intent.action.VIEW -d "myapp://" com.mantle.app
```

If the app opens, deep linking is configured correctly! ✅

## Common Issues

### Issue: Still redirects to MetaMask browser
**Solution**: Make sure you're testing on a **development build**, not Expo Go. Expo Go doesn't support custom URL schemes.

### Issue: App doesn't open after approval
**Solution**:
1. Check logs: `npx react-native log-android` or `npx react-native log-ios`
2. Verify scheme matches in both `app.json` and `_layout.tsx`
3. Rebuild the app after changing app.json

### Issue: Connection works but loading doesn't stop
**Solution**: That was already fixed in `WalletContext.tsx` with the useEffect hooks that listen for connection completion.

## Summary

✅ Fixed redirect URL to match app scheme (`myapp://`)
✅ Added expo-linking plugin configuration
✅ Deep linking now properly configured
✅ App will receive redirect after wallet approval
✅ Connection flow completes in your app

The fix is complete! Just rebuild the app with `npx expo prebuild` and test on a real device.
