# Privy Integration Guide - CORRECTED

This document outlines the **corrected** Privy authentication integration in the Mantle App Expo project, based on the official Privy expo-starter repository.

## Overview

Privy is integrated to provide secure, easy-to-use wallet authentication for the Mantle App. Users can authenticate using:
- Email
- Wallet (MetaMask, WalletConnect, etc.)
- Apple Sign-In
- Google Sign-In

## Key Changes from Previous Integration

The integration has been **completely refactored** to match the official Privy expo-starter pattern:

1. ✅ **Entry Point**: Changed from `expo-router/entry` to custom `entrypoint.js` with correct polyfill order
2. ✅ **Direct Provider Usage**: Using `@privy-io/expo` PrivyProvider directly instead of custom wrapper
3. ✅ **PrivyElements**: Added `<PrivyElements />` component for UI modals
4. ✅ **Correct Hooks**: Using `useLogin` from `@privy-io/expo/ui` instead of custom auth logic
5. ✅ **App.json Config**: Updated with correct iOS/Android settings and Privy extras

## Setup Instructions

### 1. Install Dependencies

All required dependencies have been installed:
- `@privy-io/expo` - Main Privy SDK for Expo
- `@privy-io/expo-native-extensions` - Native extensions for enhanced functionality
- `expo-secure-store` - Secure storage for authentication tokens
- `expo-apple-authentication` - Apple Sign-In support
- `react-native-passkeys` - Passkey authentication support
- `react-native-svg` - Required for Privy UI components
- `react-native-webview` - Required for OAuth flows

### 2. Configure Privy Dashboard

1. Go to [Privy Dashboard](https://dashboard.privy.io)
2. Navigate to your app (App ID: `cmjzy5joq038nl80citba1zbs`)
3. Go to **Settings → Clients** tab
4. **IMPORTANT**: Configure these settings:
   - **Allowed app identifiers**: Add your Expo Application ID
     - For Expo Go: `host.exp.Exponent`
     - For dev builds: Your bundle ID (e.g., `com.mantle.app`)
   - **Allowed app URL schemes**: Add your app scheme
     - For Expo Go: `exp`
     - For dev builds: `myapp` (from app.json scheme field)
5. Get your **Client ID** (starts with `client-`) and update `app.json`

### 3. Environment Variables

Update your environment variables in `app.json`:

```json
{
  "expo": {
    "extra": {
      "privyAppId": "your-privy-app-id-here",
      "privyClientId": "your-privy-client-id-here"
    }
  }
}
```

Or use a `.env` file (create from `.env.example`):

```bash
EXPO_PUBLIC_PRIVY_APP_ID=your-app-id-here
EXPO_PUBLIC_PRIVY_CLIENT_ID=your-client-id-here
```

### 4. Update Privy Configuration

The Privy provider is configured in `src/providers/PrivyProvider.tsx`. You can customize:
- Theme colors
- Logo URL
- Login methods
- Supported chains

## Architecture

### Key Files

1. **entrypoint.js** (NEW - Entry Point)
   - Loads polyfills in correct order: `react-native-get-random-values` → `@ethersproject/shims` → `Buffer`
   - Then imports `expo-router/entry`
   - **Critical**: This must be loaded before any React code

2. **app/_layout.tsx** (UPDATED)
   - Uses `PrivyProvider` directly from `@privy-io/expo`
   - Includes `<PrivyElements />` component for UI modals
   - Passes `appId` and `clientId` from Constants

3. **LoginButton** (`src/components/auth/LoginButton.tsx`)
   - Uses `useLogin()` hook from `@privy-io/expo/ui`
   - Uses `usePrivy()` for user state
   - No custom wrapper needed

4. **UserProfile** (`src/components/auth/UserProfile.tsx`)
   - Uses `usePrivy()` to access user and logout
   - Displays linked accounts from Privy

5. **ProfileScreen** (`src/screens/ProfileScreen.tsx`)
   - Uses `usePrivy()` for `authenticated`, `ready`, `user`
   - Shows LoginButton when not authenticated

### Removed Files

- ❌ `polyfills.js` - Replaced by `entrypoint.js`
- ❌ `src/providers/PrivyProvider.tsx` - Using SDK provider directly

## Usage

### Using the Wallet Context

```tsx
import { useWallet } from '@/src/contexts/WalletContext';

function MyComponent() {
  const {
    isConnected,
    isReady,
    address,
    user,
    connect,
    disconnect
  } = useWallet();

  // Check if Privy is ready
  if (!isReady) {
    return <Loading />;
  }

  // Check authentication status
  if (!isConnected) {
    return <LoginButton />;
  }

  // Access user data
  return (
    <View>
      <Text>Connected: {address}</Text>
      <Text>Email: {user.email?.address}</Text>
    </View>
  );
}
```

### Using Login/Logout

```tsx
import { LoginButton } from '@/src/components/auth';

// Simple login button
<LoginButton />

// Custom login flow
const { connect, disconnect } = useWallet();

await connect(); // Opens Privy login modal
await disconnect(); // Logs out user
```

## Features

### Current Implementation

✅ Email authentication
✅ Wallet connection (MetaMask, WalletConnect, etc.)
✅ Apple Sign-In
✅ Google Sign-In
✅ Embedded wallet creation
✅ User profile display
✅ Secure token storage
✅ Mantle network configuration

### Planned Enhancements

- [ ] Real transaction signing via Privy wallets
- [ ] Token balance fetching from connected wallets
- [ ] Multi-wallet support
- [ ] Social login (Twitter, Discord)
- [ ] Passkey authentication

## Troubleshooting

### Common Issues

1. **"Privy App ID not found" warning**
   - Ensure `privyAppId` is set in `app.json` under `expo.extra`
   - Check that your `.env` file is properly configured

2. **Login modal doesn't open**
   - Verify all dependencies are installed
   - Check that PrivyProvider is wrapping your app in `_layout.tsx`
   - Ensure polyfills are imported before any React code

3. **"Cannot resolve dependency" errors**
   - Run `npm install --legacy-peer-deps` to resolve peer dependency conflicts
   - The project uses React 19 which may have peer dependency warnings

4. **Native build issues**
   - Run `npx expo prebuild --clean` to regenerate native directories
   - Ensure you've installed all native dependencies

## Testing

To test the integration:

1. Start the development server:
   ```bash
   npm start
   ```

2. Navigate to the Profile tab
3. Click "Connect Wallet"
4. Choose your preferred login method
5. Verify authentication and user data display

## Security Notes

- Never commit your Privy App ID and Client ID to version control
- Use environment variables for sensitive configuration
- The Privy SDK handles secure token storage automatically
- All authentication flows use secure HTTPS connections

## Resources

- [Privy Documentation](https://docs.privy.io)
- [Privy Dashboard](https://dashboard.privy.io)
- [Expo Documentation](https://docs.expo.dev)
- [Privy Expo Starter](https://github.com/privy-io/expo-starter)

## Support

For issues specific to this integration, check the existing codebase or create an issue in your repository.

For Privy-related questions, visit:
- [Privy Discord](https://discord.gg/privy)
- [Privy Support](https://support.privy.io)
