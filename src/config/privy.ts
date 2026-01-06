// Privy configuration is now set directly in app.json
// Access it via: Constants.expoConfig?.extra?.privyAppId
// Access it via: Constants.expoConfig?.extra?.privyClientId

export const PRIVY_APP_ID = process.env.EXPO_PUBLIC_PRIVY_APP_ID || 'cmjzy5joq038nl80citba1zbs';
export const PRIVY_CLIENT_ID = process.env.EXPO_PUBLIC_PRIVY_CLIENT_ID;

// Note: PrivyProvider config is set directly in app/_layout.tsx
// This file is kept for reference only
