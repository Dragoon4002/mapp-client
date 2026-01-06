# Repository Architecture Documentation

## Project Overview

**Name**: Mantle App (Expo)
**Type**: React Native + Expo Application
**Target Platforms**: iOS, Android
**Framework**: Expo Router (File-based routing)
**Language**: TypeScript
**Blockchain**: Mantle Network (Ethereum L2)

---

## Directory Structure

```
mantle-app-expo/
├── app/                      # Expo Router - File-based routing
│   ├── (tabs)/              # Tab-based navigation group
│   │   ├── _layout.tsx      # Tab navigator configuration
│   │   ├── index.tsx        # Home tab (Feed)
│   │   ├── explore.tsx      # Explorer tab with WebView browser
│   │   ├── search.tsx       # Search tab
│   │   ├── wallet.tsx       # Wallet tab
│   │   ├── trade.tsx        # Trade/Swap tab
│   │   ├── notifications.tsx # Notifications tab
│   │   └── profile.tsx      # Profile tab
│   ├── _layout.tsx          # Root layout with providers
│   ├── connect-wallet.tsx   # Wallet connection screen
│   └── modal.tsx            # Modal screen example
│
├── src/                     # Main source code
│   ├── components/          # React components organized by feature
│   │   ├── auth/           # Authentication components
│   │   │   ├── LoginButton.tsx
│   │   │   ├── UserProfile.tsx
│   │   │   └── index.ts
│   │   ├── common/         # Reusable common components
│   │   │   ├── Avatar.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── IconButton.tsx
│   │   │   ├── SearchInput.tsx
│   │   │   ├── WalletGuard.tsx
│   │   │   └── index.ts
│   │   ├── explorer/       # [LEGACY - moved to /components]
│   │   ├── home/           # Home screen components
│   │   │   ├── ActivityFeedItem.tsx
│   │   │   ├── FeedHeader.tsx
│   │   │   └── TokenCard.tsx
│   │   ├── wallet/         # Wallet screen components
│   │   │   ├── ActionButtons.tsx
│   │   │   ├── TokenListItem.tsx
│   │   │   └── WalletHeader.tsx
│   │   ├── trade/          # Trade/Swap components
│   │   │   ├── SwapCard.tsx
│   │   │   └── TrendingTokenItem.tsx
│   │   ├── search/         # Search screen components
│   │   │   ├── PinnedApp.tsx
│   │   │   └── WeeklyPickItem.tsx
│   │   ├── notifications/  # Notification components
│   │   │   └── NotificationItem.tsx
│   │   ├── profile/        # Profile screen components
│   │   │   └── MenuItem.tsx
│   │   └── ErrorBoundary.tsx
│   │
│   ├── contexts/           # React Context providers
│   │   └── WalletContext.tsx    # WalletConnect integration & state
│   │
│   ├── hooks/              # Custom React hooks
│   │   ├── index.ts
│   │   ├── useFeed.ts      # Feed data management
│   │   ├── usePost.ts      # Post creation/management
│   │   ├── useSwap.ts      # Token swap operations
│   │   └── useUser.ts      # User data management
│   │
│   ├── services/           # API and external service integrations
│   │   ├── apiClient.ts    # Axios base client with interceptors
│   │   ├── feedService.ts  # Feed API calls
│   │   ├── postService.ts  # Post API calls
│   │   ├── userService.ts  # User API calls
│   │   ├── swapService.ts  # Swap API calls
│   │   ├── interactionService.ts # Like/comment API calls
│   │   ├── mantleService.ts     # Mantle blockchain interactions
│   │   └── index.ts
│   │
│   ├── types/              # TypeScript type definitions
│   │   ├── index.ts        # App-wide types (User, Post, Feed, etc.)
│   │   └── mantle.ts       # Mantle/blockchain specific types
│   │
│   ├── config/             # Configuration files
│   │   ├── api.ts          # API endpoints and base URLs
│   │   ├── wagmi.ts        # WalletConnect & Mantle network config
│   │   └── privy.ts        # Privy auth config (legacy)
│   │
│   ├── constants/          # App constants
│   │   ├── colors.ts       # Color palette
│   │   └── theme.ts        # Theme configuration
│   │
│   ├── data/               # Static/mock data
│   │   └── explorerData.ts # Explorer app listings & categories
│   │
│   ├── screens/            # Full screen components
│   │   ├── HomeScreen.tsx
│   │   ├── WalletScreen.tsx
│   │   ├── TradeScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── NotificationsScreen.tsx
│   │   └── ProfileScreen.tsx
│   │
│   ├── navigation/         # Navigation utilities (if needed)
│   └── providers/          # Additional provider components
│
├── components/             # Expo Router convention components
│   ├── explorer/          # Explorer browser components
│   │   ├── AppCard.tsx           # App listing card
│   │   ├── BrowserWebView.tsx    # Embedded WebView browser
│   │   ├── CategoryCard.tsx      # Category navigation card
│   │   └── TrendingTopicCard.tsx # Trending topic card
│   ├── ui/                # UI primitives
│   │   ├── icon-symbol.tsx
│   │   ├── icon-symbol.ios.tsx
│   │   └── collapsible.tsx
│   ├── themed-text.tsx    # Text with theme support
│   ├── themed-view.tsx    # View with theme support
│   ├── parallax-scroll-view.tsx
│   ├── external-link.tsx
│   ├── haptic-tab.tsx
│   └── hello-wave.tsx
│
├── hooks/                 # Expo Router convention hooks
│   ├── use-color-scheme.ts      # Color scheme hook
│   ├── use-color-scheme.web.ts  # Web-specific hook
│   └── use-theme-color.ts       # Theme color hook
│
├── constants/             # Expo Router convention constants
│   └── theme.ts          # Main theme with Colors & Fonts
│
├── assets/               # Static assets
│   └── images/          # App icons, logos, images
│
├── mocks/                # Design mockups and screenshots
│   ├── walletConnect/   # WalletConnect flow screenshots
│   ├── explorerDemo.png
│   ├── home.png
│   ├── wallet-screen.png
│   └── ...
│
├── scripts/              # Build and utility scripts
│   └── reset-project.js
│
├── .vscode/              # VS Code workspace settings
├── .claude/              # Claude AI settings
├── node_modules/         # Dependencies (gitignored)
├── .expo/                # Expo build artifacts (gitignored)
├── android/              # Native Android code (after prebuild)
├── ios/                  # Native iOS code (after prebuild)
│
└── Configuration Files
    ├── app.json          # Expo app configuration
    ├── package.json      # Dependencies and scripts
    ├── tsconfig.json     # TypeScript configuration
    ├── babel.config.js   # Babel configuration
    ├── metro.config.js   # Metro bundler config
    ├── eslint.config.js  # ESLint configuration
    ├── polyfills.js      # Crypto polyfills for React Native
    ├── crypto-polyfill.js
    └── expo-env.d.ts     # Expo TypeScript declarations
```

---

## Core Architecture Patterns

### 1. **File-based Routing (Expo Router)**
- Routes are automatically created based on file structure in `app/` directory
- Tab navigation defined in `app/(tabs)/` group
- Root layout in `app/_layout.tsx` sets up providers and global configuration

### 2. **Component Organization**
- **Feature-based**: Components grouped by screen/feature (`home/`, `wallet/`, etc.)
- **Common components**: Reusable UI components in `src/components/common/`
- **Screen components**: Full-screen views in `src/screens/`
- **Explorer components**: Special location in `components/explorer/` for Expo Router convention

### 3. **State Management**
- **Context API**: WalletContext for wallet state
- **Custom Hooks**: Feature-specific hooks (`useFeed`, `useSwap`, etc.)
- **Local State**: React useState for component-level state

### 4. **API Integration**
- **Centralized Client**: `apiClient.ts` with Axios interceptors
- **Service Layer**: Dedicated services for each domain (feed, user, swap, etc.)
- **Type Safety**: Full TypeScript coverage for API responses

### 5. **Styling**
- **Themed Components**: `ThemedText`, `ThemedView` for dark/light mode
- **StyleSheet**: React Native StyleSheet API
- **Theme System**: Centralized colors and fonts in `constants/theme.ts`

---

## Key Technologies

### Frontend
- **React Native**: v0.76.8 (via Expo)
- **Expo**: v53.0.20
- **Expo Router**: v4 (File-based navigation)
- **TypeScript**: v5.x

### Web3/Blockchain
- **WalletConnect**: v2 (`@walletconnect/modal-react-native`)
- **Mantle Network**: Ethereum L2 (Chain ID: 5000)
- **ethers.js**: Blockchain interactions (via @ethersproject)

### UI/UX
- **react-native-webview**: Embedded browser
- **expo-image**: Optimized image handling
- **@expo/vector-icons**: Icon library
- **react-native-reanimated**: Animations
- **react-native-gesture-handler**: Touch interactions

### Development
- **Babel**: JavaScript transpilation
- **Metro**: React Native bundler
- **ESLint**: Code linting
- **Jest**: Testing framework (configured)

---

## Data Flow

### 1. **Wallet Connection Flow**
```
User Action → WalletContext → WalletConnect Modal → Wallet App
                ↓
        Update Context State
                ↓
        Components Re-render
```

### 2. **API Request Flow**
```
Component → Custom Hook → Service Layer → apiClient → Backend API
                                              ↓
                                    Transform Response
                                              ↓
                                    Return to Component
```

### 3. **Navigation Flow**
```
User Tap → Expo Router → Route File → Screen Component
                              ↓
                    Update URL/Navigation State
```

### 4. **Explorer Browser Flow**
```
Home/Category Page → Click App Card → Browser Page (WebView)
                                            ↓
                                  User browses website
                                            ↓
                                  Back button → Returns to Explorer
```

---

## Feature Breakdown

### 1. **Home Tab (Feed)**
- **File**: `app/(tabs)/index.tsx`
- **Components**: `src/components/home/`
- **Services**: `feedService.ts`, `postService.ts`
- **Features**:
  - Activity feed with posts
  - Token cards
  - Like/comment interactions
  - User profiles

### 2. **Explorer Tab**
- **File**: `app/(tabs)/explore.tsx`
- **Components**: `components/explorer/`
- **Data**: `src/data/explorerData.ts`
- **Features**:
  - Home page with app categories (All, DeFi, GameFi, Betting, Trending)
  - Category pages with app listings
  - Embedded WebView browser
  - Browser navigation (back, forward, refresh)
  - URL input and search

### 3. **Wallet Tab**
- **File**: `app/(tabs)/wallet.tsx`
- **Components**: `src/components/wallet/`
- **Context**: `WalletContext.tsx`
- **Services**: `mantleService.ts`
- **Features**:
  - WalletConnect integration
  - Token balances
  - Transaction history
  - Send/receive functionality

### 4. **Trade/Swap Tab**
- **File**: `app/(tabs)/trade.tsx`
- **Components**: `src/components/trade/`
- **Services**: `swapService.ts`
- **Features**:
  - Token swapping
  - Trending tokens
  - Price charts
  - Slippage settings

### 5. **Search Tab**
- **File**: `app/(tabs)/search.tsx`
- **Components**: `src/components/search/`
- **Features**:
  - App search
  - Pinned apps
  - Weekly picks

### 6. **Notifications Tab**
- **File**: `app/(tabs)/notifications.tsx`
- **Components**: `src/components/notifications/`
- **Features**:
  - Activity notifications
  - Interaction alerts

### 7. **Profile Tab**
- **File**: `app/(tabs)/profile.tsx`
- **Components**: `src/components/profile/`
- **Features**:
  - User profile
  - Settings
  - Account management

---

## Configuration Files

### **app.json**
- Expo app configuration
- App name, version, icons
- Permissions and capabilities
- Deep linking scheme: `myapp://`
- Splash screen and icon settings

### **package.json**
Key Dependencies:
- `expo`: ~53.0.20
- `react-native`: 0.76.8
- `expo-router`: ~4.0.21
- `@walletconnect/modal-react-native`: ^1.1.0
- `react-native-webview`: ^13.16.0
- `axios`: ^1.8.0

Scripts:
- `start`: Start Expo dev server
- `android`: Run on Android device/emulator
- `ios`: Run on iOS device/simulator
- `test`: Run tests

### **tsconfig.json**
- Path alias: `@/*` → `./`
- Strict TypeScript mode enabled
- React Native type definitions included

### **metro.config.js**
- Metro bundler configuration
- Crypto polyfills for React Native
- Package resolution settings

---

## API Integration

### **Base Configuration**
- **File**: `src/config/api.ts`
- **Base URL**: Environment-specific
- **Endpoints**: Centralized endpoint definitions

### **Services**
1. **feedService.ts**: Get/search feeds
2. **postService.ts**: Create/delete posts
3. **userService.ts**: User CRUD operations
4. **swapService.ts**: Token swap operations
5. **interactionService.ts**: Like/comment actions
6. **mantleService.ts**: Blockchain interactions

### **API Client**
- **File**: `src/services/apiClient.ts`
- **Features**:
  - Axios instance with base config
  - Request/response interceptors
  - Error handling
  - Type-safe responses

---

## Blockchain Integration

### **Mantle Network**
- **Chain ID**: 5000
- **RPC URL**: https://rpc.mantle.xyz
- **Explorer**: https://explorer.mantle.xyz
- **Native Token**: MNT

### **WalletConnect**
- **Project ID**: `41e35f97b492e70d45593ce7ab0536dc`
- **Version**: 2.0
- **Deep Linking**: `myapp://`
- **Supported Methods**:
  - `eth_sendTransaction`
  - `eth_signTransaction`
  - `personal_sign`
  - `eth_signTypedData`

### **Context Provider**
- **File**: `src/contexts/WalletContext.tsx`
- **Exports**:
  - `useWallet()` hook
  - Connection state
  - Wallet address
  - Provider instance
  - Transaction methods
  - Balance fetching

---

## Build & Deployment

### **Development Build**
```bash
# Generate native code
npx expo prebuild

# Run on Android
npx expo run:android

# Run on iOS (macOS only)
npx expo run:ios
```

### **Expo Go (Limited)**
```bash
npx expo start
```
**Note**: Expo Go doesn't support WalletConnect deep linking

### **Production Build**
```bash
# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

---

## Environment Variables

Loaded via `.env` file:
- `EXPO_PUBLIC_WALLETCONNECT_PROJECT_ID`
- `EXPO_PUBLIC_API_BASE_URL`
- `EXPO_PUBLIC_APP_ID`
- `EXPO_PUBLIC_MANTLE_NETWORK`
- `EXPO_PUBLIC_PRIVATE_KEY`

---

## Testing Strategy

### **Unit Tests**
- Components: Jest + React Native Testing Library
- Services: Jest with mock data
- Hooks: React Hooks Testing Library

### **Integration Tests**
- API integration tests
- WalletConnect flow tests

### **E2E Tests**
- Detox (configured but not fully implemented)

---

## Documentation Files

- `README.md`: Project overview
- `SETUP.md`: Setup instructions
- `API_EXAMPLES.md`: API usage examples
- `EXPLORER_IMPLEMENTATION.md`: Explorer feature docs
- `WALLETCONNECT_SOLUTION.md`: WalletConnect integration guide
- `MANTLE_SETUP_COMPLETE.md`: Mantle integration docs
- `BACKEND_IMPLEMENTATION.md`: Backend architecture
- `PROJECT_STATUS.md`: Current project status
- `TODO.md`: Task tracking

---

## Known Issues & Limitations

1. **Expo Go Limitation**: WalletConnect deep linking requires development/production build
2. **File Watchers**: May need to increase system limit on Linux
3. **Privy Integration**: Legacy code, WalletConnect is now primary
4. **Some components** exist in both `src/components/` and `components/` (migration in progress)

---

## Development Workflow

1. **Start Development Server**
   ```bash
   npx expo start
   ```

2. **Run on Device**
   ```bash
   # For WalletConnect testing
   npx expo run:android
   ```

3. **Code Structure**
   - New screens → `app/(tabs)/`
   - New components → `src/components/{feature}/`
   - New services → `src/services/`
   - New hooks → `src/hooks/`

4. **Adding Features**
   - Create types in `src/types/`
   - Add service in `src/services/`
   - Create hook in `src/hooks/`
   - Build components in `src/components/`
   - Create screen in `app/(tabs)/`

---

## Best Practices

1. **TypeScript**: Always use proper types, avoid `any`
2. **Components**: Keep components small and focused
3. **Hooks**: Extract logic into custom hooks
4. **Services**: Keep API calls in service layer
5. **Context**: Use context for global state only
6. **Styling**: Use theme constants for colors/fonts
7. **Images**: Use `expo-image` for optimization
8. **Icons**: Use `IconSymbol` component for consistency

---

## Performance Optimization

1. **Code Splitting**: Dynamic imports where applicable
2. **Image Optimization**: expo-image with caching
3. **Memo**: React.memo for expensive components
4. **Lazy Loading**: Lazy load routes and heavy components
5. **Bundle Size**: Monitor with `npx expo export`

---

## Security Considerations

1. **Private Keys**: Never commit to git
2. **API Keys**: Use environment variables
3. **Deep Linking**: Validate redirect URLs
4. **WebView**: Sanitize user input in browser
5. **Wallet**: User confirmation for all transactions

---

This architecture is designed for scalability, maintainability, and follows React Native/Expo best practices. The project uses modern patterns like file-based routing, TypeScript, and context-based state management.
