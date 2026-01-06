# Privy Integration Fixes - Summary

## What Was Wrong

The initial integration didn't follow the official Privy expo-starter pattern. Key issues:

1. ❌ Using `polyfills.js` imported in `_layout.tsx` - polyfills must load BEFORE React
2. ❌ Custom `PrivyProvider` wrapper component - should use SDK provider directly
3. ❌ Missing `<PrivyElements />` - required for Privy UI modals
4. ❌ Custom `WalletContext` using Privy hooks indirectly
5. ❌ Wrong app.json configuration
6. ❌ Entry point was `expo-router/entry` instead of custom entrypoint

## What Was Fixed

### 1. Entry Point (`package.json` + `entrypoint.js`)
**Before:**
```json
"main": "expo-router/entry"
```

**After:**
```json
"main": "entrypoint.js"
```

Created `entrypoint.js`:
```javascript
import "react-native-get-random-values";
import "@ethersproject/shims";
import { Buffer } from "buffer";
global.Buffer = Buffer;
import "expo-router/entry";
```

### 2. Layout File (`app/_layout.tsx`)
**Before:**
```tsx
import '../polyfills';
import { PrivyProvider } from '@/src/providers/PrivyProvider';

<PrivyProvider>
  <WalletProvider>
    <RootLayoutNav />
  </WalletProvider>
</PrivyProvider>
```

**After:**
```tsx
import { PrivyProvider } from '@privy-io/expo';
import { PrivyElements } from '@privy-io/expo/ui';
import Constants from 'expo-constants';

<PrivyProvider
  appId={Constants.expoConfig?.extra?.privyAppId}
  clientId={Constants.expoConfig?.extra?.privyClientId}
>
  <WalletProvider>
    <RootLayoutNav />
  </WalletProvider>
  <PrivyElements />
</PrivyProvider>
```

### 3. LoginButton Component
**Before:**
```tsx
const { connect, disconnect } = useWallet();
// Custom connect/disconnect logic
```

**After:**
```tsx
import { useLogin } from '@privy-io/expo/ui';
import { usePrivy } from '@privy-io/expo';

const { login } = useLogin();
const { user, logout } = usePrivy();

await login({ loginMethods: ['email', 'wallet', 'apple', 'google'] });
```

### 4. UserProfile Component
**Before:**
```tsx
const { user, disconnect } = useWallet();
// Access custom user object
```

**After:**
```tsx
import { usePrivy } from '@privy-io/expo';

const { user, logout, authenticated } = usePrivy();
// Access Privy's user.linked_accounts directly
```

### 5. ProfileScreen
**Before:**
```tsx
const { isConnected, isReady, address } = useWallet();
```

**After:**
```tsx
import { usePrivy } from '@privy-io/expo';

const { authenticated, ready, user } = usePrivy();
```

### 6. app.json Configuration
**Changes:**
- Added `"usesAppleSignIn": true` to iOS config
- Updated scheme to `"myapp"` (from `"mantleappexpo"`)
- Changed iOS deploymentTarget to `"17.5"` (from `"13.4"`)
- Changed Android compileSdkVersion to `35` (from minSdkVersion 23)
- Added `"expo-font"` plugin
- Updated associatedDomains format
- Added infoPlist with NSAppTransportSecurity

## Files Removed

- ✅ `polyfills.js` - Replaced by `entrypoint.js`
- ✅ `src/providers/PrivyProvider.tsx` - Using SDK provider directly

## Files Created

- ✅ `entrypoint.js` - Proper polyfill loading
- ✅ `PRIVY_FIXES.md` - This file

## Files Modified

- ✅ `package.json` - Changed main entry point
- ✅ `app/_layout.tsx` - Direct PrivyProvider usage with PrivyElements
- ✅ `app.json` - Correct Privy configuration
- ✅ `src/components/auth/LoginButton.tsx` - useLogin hook
- ✅ `src/components/auth/UserProfile.tsx` - usePrivy hook
- ✅ `src/screens/ProfileScreen.tsx` - usePrivy hook
- ✅ `src/config/privy.ts` - Updated comments
- ✅ `PRIVY_INTEGRATION.md` - Corrected documentation

## Next Steps

1. **Update Privy Dashboard:**
   - Go to https://dashboard.privy.io
   - Navigate to Settings → Clients
   - Add your app's bundle identifier to "Allowed app identifiers"
   - Add your app scheme to "Allowed app URL schemes"
   - Get your Client ID and update `app.json`

2. **Test the Integration:**
   ```bash
   npm start
   ```
   - Navigate to Profile tab
   - Click "Connect Wallet"
   - Test email/wallet login

3. **For Production:**
   - Update bundle identifiers in app.json
   - Configure associated domain for passkeys
   - Run `npx expo prebuild` before native builds

## Key Differences from expo-starter

Our implementation maintains:
- ✅ Existing WalletContext (now using Privy hooks internally)
- ✅ Tab-based navigation structure
- ✅ Existing app theme and styling
- ✅ Profile/Wallet/Trade screens

The expo-starter has:
- Single index screen
- Different component structure
- Simpler UI

Our integration follows the **same pattern** but preserves your app's architecture.

## Verification Checklist

- [x] entrypoint.js loads polyfills correctly
- [x] PrivyProvider wraps app with appId and clientId
- [x] PrivyElements included in layout
- [x] LoginButton uses useLogin hook
- [x] Components use usePrivy instead of custom hooks
- [x] app.json has correct Privy configuration
- [x] No custom PrivyProvider wrapper

## Reference

Based on: `/home/sounak/programming/silonelabs/mantle_app/expo-starter`
Official repo: https://github.com/privy-io/expo-starter
