# Mantle Agent Kit Integration

Complete documentation for Mantle Agent Kit SDK integration in the mobile app.

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Features](#features)
4. [Setup & Configuration](#setup--configuration)
5. [Usage Guide](#usage-guide)
6. [API Reference](#api-reference)
7. [Security Considerations](#security-considerations)
8. [Troubleshooting](#troubleshooting)

---

## Overview

This app integrates the [Mantle Agent Kit SDK](https://github.com/mantle/agent-kit) to provide seamless token swaps across multiple DEX protocols on the Mantle Network.

### What is Mantle Agent Kit?

Mantle Agent Kit is a comprehensive SDK that enables developers to interact with:
- **Native Mantle DEXs**: Agni Finance, Merchant Moe, Uniswap V3
- **DEX Aggregators**: 1inch, OpenOcean, OKX DEX
- **Token Operations**: Swaps, quotes, balance checks

### Integration Approach

```
┌─────────────────────┐
│   Mobile App        │  → React Native + Expo
│   (Frontend)        │  → TypeScript
└──────────┬──────────┘
           │ REST API
           │ (HTTPS)
           ▼
┌─────────────────────┐
│   Backend Server    │  → Node.js + Express
│   (API Layer)       │  → Mantle Agent Kit SDK
└──────────┬──────────┘
           │
           │ JSON-RPC
           ▼
┌─────────────────────┐
│   Mantle Network    │  → mainnet / testnet
│   (Blockchain)      │  → Smart Contracts
└─────────────────────┘
```

**Why This Architecture?**
- ✅ **Security**: Private keys never leave the backend server
- ✅ **Reliability**: Centralized transaction management
- ✅ **Scalability**: Backend can handle multiple users
- ✅ **Monitoring**: Easy to track and log transactions

---

## Architecture

### Component Hierarchy

```
src/
├── types/
│   └── mantle.ts                 # TypeScript types and token definitions
├── services/
│   └── mantleService.ts          # Client-side service wrapper
├── hooks/
│   └── useSwap.ts                # React hooks for swap operations
├── components/
│   └── trade/
│       ├── SwapCard.tsx          # Swap input component
│       └── TrendingTokenItem.tsx # Token list item
└── screens/
    └── TradeScreen.tsx           # Main swap interface
```

### Data Flow

```
1. User Input
   TradeScreen → SwapCard component
   ↓
2. Quote Request
   TradeScreen → useSwap hook → mantleService → Backend API
   ↓
3. Quote Response
   Backend API → mantleService → useSwap hook → TradeScreen
   ↓
4. Display Quote
   TradeScreen → SwapCard component → User
   ↓
5. Execute Swap (user confirms)
   TradeScreen → useSwap hook → mantleService → Backend API
   ↓
6. Transaction Result
   Backend API → mantleService → useSwap hook → TradeScreen → Alert
```

---

## Features

### 1. Multi-Protocol Swap Quotes

Get quotes from multiple DEX protocols:

| Protocol       | Type           | Features                           |
|----------------|----------------|------------------------------------|
| Agni Finance   | Native DEX     | Low fees, deep liquidity           |
| Merchant Moe   | Native DEX     | AMM with concentrated liquidity    |
| Uniswap V3     | DEX            | Popular, wide token support        |
| 1inch          | Aggregator     | Best rates, multi-path routing     |
| OpenOcean      | Aggregator     | Cross-chain support                |
| OKX DEX        | Aggregator     | High liquidity, low slippage       |

### 2. Automatic Quote Fetching

- **Debounced Auto-Fetch**: Quotes automatically update 1 second after amount changes
- **Real-time Rate Updates**: Get latest exchange rates without manual refresh
- **Multiple Protocol Support**: Select specific DEX or compare all

### 3. Best Quote Discovery

Compare quotes across all protocols to find the best rate:

```typescript
const quotes = await getBestQuote(fromToken, toToken, amount);
// Returns sorted array: best quote first
```

### 4. Swap Execution

Execute swaps with:
- Customizable slippage tolerance
- Real-time transaction status
- Block explorer integration
- Transaction history

### 5. Token Management

Pre-configured Mantle tokens:

| Token | Symbol | Address | Decimals |
|-------|--------|---------|----------|
| Mantle | MNT | `0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000` | 18 |
| USD Coin | USDC | `0x09Bc4E0D864854c6aFB6eB9A9cdF58aC190D0dF9` | 6 |
| Tether | USDT | `0x201EBa5CC46D216Ce6DC03F6a759e8E766e956aE` | 6 |
| Wrapped Ether | WETH | `0xdEAddEaDdeadDEadDEADDEAddEADDEAddead1111` | 18 |
| Mantle Staked Ether | mETH | `0xcDA86A272531e8640cD7F1a92c01839911B90bb0` | 18 |

---

## Setup & Configuration

### 1. Environment Variables

Required variables in `.env`:

```env
# Mobile App Configuration
EXPO_PUBLIC_APP_ID=e241cde4dff4cf604dc5d973ff7a9a738dc59858eac06eab5868c4b39e3c11ea
EXPO_PUBLIC_MANTLE_NETWORK=mainnet
EXPO_PUBLIC_API_BASE_URL=http://localhost:3001

# Optional: Use mock data for testing without backend
EXPO_PUBLIC_USE_MOCK_SWAP=false
```

### 2. Backend Setup

See [BACKEND_IMPLEMENTATION.md](./BACKEND_IMPLEMENTATION.md) for complete backend setup guide.

Quick start:
```bash
# In backend directory
npm install express cors dotenv mantle-agent-kit-sdk
npm run dev
```

### 3. Network Configuration

**Mainnet** (Production):
```env
EXPO_PUBLIC_MANTLE_NETWORK=mainnet
```
- Real tokens and transactions
- Real money involved
- Higher gas costs

**Testnet** (Development):
```env
EXPO_PUBLIC_MANTLE_NETWORK=testnet
```
- Test tokens (no real value)
- Free testnet MNT from faucet
- Safe for testing

---

## Usage Guide

### Basic Swap Flow

1. **Select Tokens**
   - Choose "from" token (e.g., USDC)
   - Choose "to" token (e.g., WETH)

2. **Enter Amount**
   - Input amount to swap
   - Quote auto-fetches after 1 second

3. **Review Quote**
   - Exchange rate
   - Price impact
   - Estimated gas cost
   - Selected protocol

4. **Compare Protocols** (Optional)
   - Tap "Compare All DEXs"
   - View quotes from all protocols
   - Best rate highlighted at top

5. **Execute Swap**
   - Tap "Swap" button
   - Review confirmation dialog
   - Confirm transaction
   - View transaction hash
   - Open block explorer

### Code Examples

#### Get Single Quote

```typescript
import { useSwap } from '../hooks/useSwap';
import { MANTLE_TOKENS } from '../types/mantle';

const MyComponent = () => {
  const { getQuote, quote, loading } = useSwap();

  const fetchQuote = async () => {
    await getQuote({
      fromToken: MANTLE_TOKENS.USDC.address,
      toToken: MANTLE_TOKENS.WETH.address,
      amount: '100',
      protocol: 'agni',
    });
  };

  return (
    <View>
      {loading && <ActivityIndicator />}
      {quote && <Text>Rate: {quote.rate}</Text>}
    </View>
  );
};
```

#### Get Best Quote

```typescript
const MyComponent = () => {
  const { getBestQuote, quotes, loading } = useSwap();

  const fetchBestQuote = async () => {
    const allQuotes = await getBestQuote(
      MANTLE_TOKENS.USDC.address,
      MANTLE_TOKENS.WETH.address,
      '100'
    );

    // Best quote is first in array
    const bestQuote = allQuotes[0];
    console.log(`Best rate: ${bestQuote.rate} on ${bestQuote.protocol}`);
  };

  return (
    <FlatList
      data={quotes}
      renderItem={({ item }) => (
        <Text>{item.protocol}: {item.toAmount}</Text>
      )}
    />
  );
};
```

#### Execute Swap

```typescript
const MyComponent = () => {
  const { executeSwap } = useSwap();

  const handleSwap = async () => {
    try {
      const result = await executeSwap({
        fromToken: MANTLE_TOKENS.USDC.address,
        toToken: MANTLE_TOKENS.WETH.address,
        amount: '100',
        slippage: 0.5, // 0.5%
        protocol: 'agni',
      });

      Alert.alert('Success!', `TX: ${result.txHash}`);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return <Button onPress={handleSwap} title="Swap" />;
};
```

---

## API Reference

### Types

#### `DEXProtocol`
```typescript
type DEXProtocol =
  | 'agni'           // Agni Finance
  | 'merchant-moe'   // Merchant Moe
  | 'uniswap'        // Uniswap V3
  | '1inch'          // 1inch Aggregator
  | 'openocean'      // OpenOcean
  | 'okx';           // OKX DEX
```

#### `SwapParams`
```typescript
interface SwapParams {
  fromToken: string;    // Token address
  toToken: string;      // Token address
  amount: string;       // Amount in token decimals
  slippage?: number;    // Optional: default 0.5%
  protocol?: DEXProtocol; // Optional: specific protocol
}
```

#### `SwapQuote`
```typescript
interface SwapQuote {
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;
  rate: string;         // Exchange rate
  priceImpact?: string; // Price impact percentage
  gas?: string;         // Estimated gas cost
  protocol?: DEXProtocol;
}
```

#### `SwapResult`
```typescript
interface SwapResult {
  txHash: string;       // Transaction hash
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;     // Actual received amount
  protocol: DEXProtocol;
}
```

### Hooks

#### `useSwap()`

Returns swap functionality and state:

```typescript
const {
  loading,      // boolean: Operation in progress
  error,        // Error | null: Last error
  quote,        // SwapQuote | null: Current quote
  quotes,       // SwapQuote[]: Multiple quotes
  getQuote,     // (params: SwapParams) => Promise<SwapQuote | null>
  getBestQuote, // (from, to, amount) => Promise<SwapQuote[]>
  executeSwap,  // (params: SwapParams) => Promise<SwapResult | null>
  clearQuote,   // () => void: Clear quote state
} = useSwap();
```

#### `useSwapAvailable()`

Check if Mantle service is available:

```typescript
const {
  available,         // boolean: Service availability
  checkAvailability, // () => Promise<void>
} = useSwapAvailable();
```

### Service Methods

#### `mantleSwapService`

Core service for Mantle operations:

```typescript
// Initialize service
await mantleSwapService.initialize();

// Check availability
const isAvailable = mantleSwapService.isAvailable();
const isBackendConnected = mantleSwapService.isBackendConnected();

// Get quote
const quote = await mantleSwapService.getSwapQuote({
  fromToken: '0x...',
  toToken: '0x...',
  amount: '100',
  protocol: 'agni',
});

// Get best quote
const quotes = await mantleSwapService.getBestQuote({
  fromToken: '0x...',
  toToken: '0x...',
  amount: '100',
});

// Execute swap (requires backend)
const result = await mantleSwapService.executeSwap({
  fromToken: '0x...',
  toToken: '0x...',
  amount: '100',
  slippage: 0.5,
  protocol: 'agni',
});
```

---

## Security Considerations

### Critical Security Rules

1. ⚠️ **NEVER store private keys in the mobile app**
   - Private keys must only exist on the backend server
   - Use environment variables on backend, not in mobile app
   - Never commit `.env` files with private keys

2. ⚠️ **Always use HTTPS for backend communication**
   - Use TLS/SSL certificates in production
   - Verify SSL certificates
   - Don't disable SSL verification

3. ⚠️ **Implement proper authentication**
   - Add API key authentication
   - Use JWT tokens for user sessions
   - Rate limit API endpoints

4. ⚠️ **Validate all inputs**
   - Validate token addresses
   - Check amount limits
   - Verify slippage is reasonable

5. ⚠️ **Monitor transactions**
   - Log all swap attempts
   - Set up alerts for failed transactions
   - Track wallet balance

### Backend Security Checklist

- [ ] Private keys stored in secure environment (AWS Secrets Manager, Vault)
- [ ] HTTPS enabled with valid SSL certificate
- [ ] API authentication implemented
- [ ] Rate limiting configured
- [ ] Input validation on all endpoints
- [ ] Error messages don't leak sensitive data
- [ ] Transaction logging enabled
- [ ] Monitoring and alerts set up
- [ ] IP whitelisting (if applicable)
- [ ] Regular security audits

### User Security Best Practices

- [ ] Always verify transaction details before confirming
- [ ] Check token addresses match expected tokens
- [ ] Review exchange rate and price impact
- [ ] Start with small test amounts
- [ ] Keep app updated to latest version
- [ ] Report suspicious activity immediately

---

## Troubleshooting

### Common Issues

#### 1. "Backend server not available"

**Problem**: Mobile app can't connect to backend.

**Solutions**:
- Verify backend is running: `curl http://localhost:3001/health`
- Check `EXPO_PUBLIC_API_BASE_URL` in `.env`
- Ensure mobile device can reach backend (same network for localhost)
- Use ngrok for local development: `ngrok http 3001`

#### 2. "Failed to get quote"

**Problem**: Quote request returns error.

**Solutions**:
- Verify token addresses are correct
- Check amount is valid (not zero or negative)
- Ensure selected protocol is supported
- Check backend logs for detailed error
- Verify Mantle network is accessible

#### 3. "Insufficient liquidity"

**Problem**: DEX doesn't have enough liquidity for swap.

**Solutions**:
- Reduce swap amount
- Try different DEX protocol
- Check if token pair exists on selected DEX
- Use "Compare All DEXs" to find liquidity

#### 4. "Transaction failed"

**Problem**: Swap transaction reverted on blockchain.

**Solutions**:
- Increase slippage tolerance (default is 0.5%)
- Reduce swap amount
- Check wallet has sufficient balance
- Verify gas price isn't too low
- Try again after network congestion clears

#### 5. Mock data instead of real quotes

**Problem**: App shows mock quotes instead of real data.

**Solutions**:
- Check backend is running and accessible
- Verify `EXPO_PUBLIC_USE_MOCK_SWAP` is not set to `true`
- Check backend initialization logs
- Test backend health endpoint

### Debug Mode

Enable detailed logging:

```typescript
// In mantleService.ts, add console logs
async getSwapQuote(params: SwapParams): Promise<SwapQuote> {
  console.log('Request params:', params);
  console.log('Backend URL:', BACKEND_URL);
  console.log('Backend available:', this.backendAvailable);
  // ... rest of method
}
```

### Network Debugging

Test backend connectivity:

```bash
# Health check
curl http://localhost:3001/health

# Test quote endpoint
curl -X POST http://localhost:3001/api/swap/quote \
  -H "Content-Type: application/json" \
  -d '{
    "fromToken": "0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000",
    "toToken": "0x09Bc4E0D864854c6aFB6eB9A9cdF58aC190D0dF9",
    "amount": "1",
    "protocol": "agni"
  }'
```

### Getting Help

1. **Check Logs**
   - Mobile app: Metro bundler console
   - Backend: Server console output
   - Blockchain: Block explorer

2. **Documentation**
   - [Mantle Agent Kit Docs](https://github.com/mantle/agent-kit)
   - [Mantle Network Docs](https://docs.mantle.xyz)
   - Backend Implementation: `BACKEND_IMPLEMENTATION.md`

3. **Community Support**
   - Mantle Discord
   - GitHub Issues
   - Developer Forums

---

## Performance Optimization

### 1. Quote Caching

Avoid unnecessary API calls:

```typescript
// Cache quotes for 30 seconds
const QUOTE_CACHE_TIME = 30000;
let lastQuote: SwapQuote | null = null;
let lastQuoteTime = 0;

const getQuote = async (params: SwapParams) => {
  const now = Date.now();
  if (lastQuote && now - lastQuoteTime < QUOTE_CACHE_TIME) {
    return lastQuote;
  }

  lastQuote = await mantleSwapService.getSwapQuote(params);
  lastQuoteTime = now;
  return lastQuote;
};
```

### 2. Debounced Input

Already implemented in TradeScreen (1 second debounce).

### 3. Parallel Quote Fetching

Backend fetches quotes from multiple protocols in parallel:

```typescript
const quotes = await Promise.all([
  agent.getSwapQuote({ ...params, dex: 'agni' }),
  agent.getSwapQuote({ ...params, dex: 'merchantmoe' }),
  agent.get1inchQuote(params),
]);
```

### 4. Loading States

Show appropriate loading indicators:

```typescript
{loading && <ActivityIndicator />}
{quote && <QuoteDisplay quote={quote} />}
{error && <ErrorMessage error={error} />}
```

---

## Future Enhancements

Potential improvements:

- [ ] Transaction history tracking
- [ ] Favorite token pairs
- [ ] Price alerts and notifications
- [ ] Advanced chart integration
- [ ] Limit orders
- [ ] Multi-hop swaps
- [ ] Cross-chain swaps
- [ ] Portfolio tracking
- [ ] Gas price optimization
- [ ] MEV protection

---

## Changelog

### v1.0.0 (Current)
- Initial Mantle Agent Kit integration
- Multi-protocol swap quotes
- Swap execution via backend
- 6 DEX protocols supported
- Auto-quote fetching
- Mock data fallback

---

## License

See project LICENSE file.

## Support

For issues or questions:
- Backend setup: See `BACKEND_IMPLEMENTATION.md`
- Mantle SDK: [GitHub](https://github.com/mantle/agent-kit)
- App issues: Create GitHub issue
