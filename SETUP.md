# Mantle App Setup Guide

This is a modern social trading app built with React Native Expo, featuring Privy wallet integration.

## 🏗️ Project Structure

```
mantle-app-expo/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components (Avatar, Button, Card, etc.)
│   │   ├── home/            # Home screen components
│   │   ├── trade/           # Trade screen components
│   │   ├── wallet/          # Wallet screen components
│   │   ├── search/          # Search screen components
│   │   ├── profile/         # Profile screen components
│   │   └── notifications/   # Notification components
│   ├── screens/             # Main screen components
│   │   ├── HomeScreen.tsx
│   │   ├── TradeScreen.tsx
│   │   ├── WalletScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── NotificationsScreen.tsx
│   ├── constants/           # Theme, colors, and constants
│   │   ├── colors.ts
│   │   └── theme.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   └── config/              # Configuration files
│       └── privy.ts         # Privy wallet configuration
├── app/                     # Expo Router file-based routing
│   ├── (tabs)/             # Tab navigation screens
│   └── _layout.tsx         # Root layout with Privy Provider
└── mocks/                   # Design mockups
```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Privy Wallet

1. Go to [Privy Dashboard](https://dashboard.privy.io/)
2. Create a new app or use an existing one
3. Copy your App ID
4. Create a `.env` file in the project root:

```bash
cp .env.example .env
```

5. Add your Privy App ID to `.env`:

```
EXPO_PUBLIC_PRIVY_APP_ID=your-actual-privy-app-id
```

### 3. Run the App

```bash
# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## 📱 Features

### Screens

- **Home**: Activity feed with token purchases, charts, and social interactions
- **Search**: Discover apps, weekly picks, and trending coins
- **Trade/Swap**: Token swapping interface with trending tokens list
- **Notifications**: Social notifications (follows, likes, mentions)
- **Wallet**: View balance, manage tokens, buy/sell/send/request
- **Profile**: User profile with settings and menu options

### Key Components

#### Common Components
- **Avatar**: User/token avatars with optional badge
- **Button**: Customizable button with variants (primary, secondary, tertiary, ghost)
- **Card**: Container component for content
- **SearchInput**: Search bar with icon
- **IconButton**: Icon-based button component

#### Screen-Specific Components
- **TokenCard**: Displays token information with chart
- **SwapCard**: Token input for swap interface
- **TrendingTokenItem**: List item for trending tokens
- **NotificationItem**: Social notification item
- **MenuItem**: Profile menu item

### Theme System

The app uses a dark theme with customizable colors defined in `src/constants/`:
- Background colors
- Text colors (primary, secondary, tertiary)
- Accent colors (blue, green, red, orange, purple)
- Spacing, border radius, and typography scales

## 🔧 Customization

### Colors

Edit `src/constants/colors.ts` to customize the color palette.

### Theme

Edit `src/constants/theme.ts` to adjust spacing, font sizes, and other design tokens.

### Components

All components are modular and can be customized independently. Each component follows a consistent pattern with TypeScript interfaces for props.

## 🔐 Privy Wallet Integration

Privy is integrated at the root level in `app/_layout.tsx`. The wallet functionality can be accessed throughout the app using Privy's hooks:

```typescript
import { usePrivy } from '@privy-io/expo';

const { user, login, logout } = usePrivy();
```

## 📝 TypeScript

The project is fully typed with TypeScript. All type definitions are in `src/types/index.ts`.

## 🎨 Design

The UI is based on the mockups in the `mocks/` folder, featuring:
- Modern dark theme
- Clean, minimal design
- Smooth animations
- Haptic feedback on tab switches

## 🤝 Contributing

When adding new features:
1. Follow the existing folder structure
2. Use TypeScript for type safety
3. Keep components small and focused
4. Use the theme constants for consistency

## 📄 License

Private project for Mantle App.
