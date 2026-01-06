# Backend Implementation Guide for Mantle Swaps

This guide explains how to set up a secure backend server to handle swap execution using the Mantle Agent Kit SDK.

## Why Backend is Required

**CRITICAL SECURITY**: Swap execution requires private keys to sign transactions. Private keys must NEVER be exposed in a mobile app. All blockchain transactions must be executed server-side.

The mobile app currently:
- ✅ Fetches swap quotes (read-only, no private keys needed)
- ✅ Shows UI for protocol selection and quote comparison
- ❌ Cannot execute swaps (requires backend)

## Architecture Overview

```
Mobile App (React Native)     Backend Server (Node.js)      Mantle Network
─────────────────────         ────────────────────────      ──────────────

TradeScreen                   Express API                   DEX Protocols
    │                              │                        │
    ├─ Get Quote Request ─────────►│                        │
    │                              ├─ MNTAgentKit          │
    │                              ├─ getSwapQuote() ──────►│
    │                              │                        │
    │◄─── Quote Response ──────────┤                        │
    │                              │                        │
    ├─ Execute Swap Request ───────►│                       │
    │                              ├─ Sign with private key │
    │                              ├─ executeSwap() ────────►│
    │                              │                        │
    │◄─── Transaction Hash ────────┤                        │
```

## Step 1: Set Up Backend Project

Create a new Node.js project for your backend:

```bash
mkdir mantle-swap-backend
cd mantle-swap-backend
npm init -y
```

Install required dependencies:

```bash
npm install express cors dotenv mantle-agent-kit-sdk
npm install -D @types/express @types/cors @types/node typescript ts-node
```

## Step 2: Backend Environment Configuration

Create `.env` file in backend project:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Mantle Agent Kit Configuration
APP_ID=e241cde4dff4cf604dc5d973ff7a9a738dc59858eac06eab5868c4b39e3c11ea
MANTLE_NETWORK=mainnet
PRIVATE_KEY=your_private_key_here

# OKX DEX (Optional)
OKX_API_KEY=
OKX_SECRET_KEY=
OKX_API_PASSPHRASE=
OKX_PROJECT_ID=

# 1inch (Optional - for higher rate limits)
ONEINCH_API_KEY=

# Security
ALLOWED_ORIGINS=http://localhost:8081,exp://localhost:8081
API_KEY=your-secure-api-key-here
```

**IMPORTANT**:
- Never commit `.env` to version control
- Use a dedicated wallet for swaps with limited funds
- Implement proper authentication and rate limiting in production

## Step 3: Create Backend Server

Create `src/server.ts`:

```typescript
import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { MNTAgentKit } from 'mantle-agent-kit-sdk';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true,
}));
app.use(express.json());

// Initialize Mantle Agent Kit
let agent: MNTAgentKit;

const initializeAgent = async () => {
  try {
    agent = new MNTAgentKit({
      appId: process.env.APP_ID!,
      network: process.env.MANTLE_NETWORK as 'mainnet' | 'testnet',
      privateKey: process.env.PRIVATE_KEY!,
      // Optional: Add OKX credentials if you want to use OKX DEX
      okxConfig: process.env.OKX_API_KEY ? {
        apiKey: process.env.OKX_API_KEY,
        secretKey: process.env.OKX_SECRET_KEY!,
        apiPassphrase: process.env.OKX_API_PASSPHRASE!,
        projectId: process.env.OKX_PROJECT_ID!,
      } : undefined,
      // Optional: Add 1inch API key for higher rate limits
      oneInchApiKey: process.env.ONEINCH_API_KEY,
    });

    console.log('✅ Mantle Agent Kit initialized');
    console.log('Network:', process.env.MANTLE_NETWORK);
    console.log('Wallet Address:', await agent.getAddress());
  } catch (error) {
    console.error('❌ Failed to initialize Mantle Agent Kit:', error);
    throw error;
  }
};

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    network: process.env.MANTLE_NETWORK,
  });
});

// Get swap quote from specific DEX protocol
app.post('/api/swap/quote', async (req: Request, res: Response) => {
  try {
    const { fromToken, toToken, amount, protocol } = req.body;

    if (!fromToken || !toToken || !amount) {
      return res.status(400).json({
        error: 'Missing required parameters: fromToken, toToken, amount'
      });
    }

    let quote;

    switch (protocol) {
      case 'agni':
        quote = await agent.getSwapQuote({
          fromToken,
          toToken,
          amount,
          dex: 'agni',
        });
        break;

      case 'merchant-moe':
        quote = await agent.getSwapQuote({
          fromToken,
          toToken,
          amount,
          dex: 'merchantmoe',
        });
        break;

      case 'uniswap':
        quote = await agent.getSwapQuote({
          fromToken,
          toToken,
          amount,
          dex: 'uniswap',
        });
        break;

      case '1inch':
        quote = await agent.get1inchQuote({
          fromToken,
          toToken,
          amount,
        });
        break;

      case 'openocean':
        quote = await agent.getOpenOceanQuote({
          fromToken,
          toToken,
          amount,
        });
        break;

      case 'okx':
        quote = await agent.getOKXQuote({
          fromToken,
          toToken,
          amount,
        });
        break;

      default:
        // Default to Agni if no protocol specified
        quote = await agent.getSwapQuote({
          fromToken,
          toToken,
          amount,
          dex: 'agni',
        });
    }

    res.json({
      ...quote,
      protocol: protocol || 'agni',
    });
  } catch (error) {
    console.error('Error getting quote:', error);
    res.status(500).json({
      error: 'Failed to get swap quote',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Get best quote from multiple DEX protocols
app.post('/api/swap/best-quote', async (req: Request, res: Response) => {
  try {
    const { fromToken, toToken, amount } = req.body;

    if (!fromToken || !toToken || !amount) {
      return res.status(400).json({
        error: 'Missing required parameters: fromToken, toToken, amount'
      });
    }

    // Fetch quotes from all protocols in parallel
    const quotePromises = [
      agent.getSwapQuote({ fromToken, toToken, amount, dex: 'agni' })
        .then(q => ({ ...q, protocol: 'agni' }))
        .catch(() => null),

      agent.getSwapQuote({ fromToken, toToken, amount, dex: 'merchantmoe' })
        .then(q => ({ ...q, protocol: 'merchant-moe' }))
        .catch(() => null),

      agent.getSwapQuote({ fromToken, toToken, amount, dex: 'uniswap' })
        .then(q => ({ ...q, protocol: 'uniswap' }))
        .catch(() => null),

      agent.get1inchQuote({ fromToken, toToken, amount })
        .then(q => ({ ...q, protocol: '1inch' }))
        .catch(() => null),
    ];

    const quotes = (await Promise.all(quotePromises))
      .filter(q => q !== null);

    // Sort by output amount (descending)
    quotes.sort((a, b) =>
      parseFloat(b.toAmount) - parseFloat(a.toAmount)
    );

    res.json(quotes);
  } catch (error) {
    console.error('Error getting best quote:', error);
    res.status(500).json({
      error: 'Failed to get best quote',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Execute swap on specified DEX protocol
app.post('/api/swap/execute', async (req: Request, res: Response) => {
  try {
    const { fromToken, toToken, amount, slippage, protocol } = req.body;

    if (!fromToken || !toToken || !amount) {
      return res.status(400).json({
        error: 'Missing required parameters: fromToken, toToken, amount'
      });
    }

    // Optional: Implement authentication middleware here
    // const apiKey = req.headers['x-api-key'];
    // if (apiKey !== process.env.API_KEY) {
    //   return res.status(401).json({ error: 'Unauthorized' });
    // }

    let result;

    switch (protocol) {
      case 'agni':
        result = await agent.agniSwap({
          fromToken,
          toToken,
          amount,
          slippage: slippage || 0.5,
        });
        break;

      case 'merchant-moe':
        result = await agent.merchantMoeSwap({
          fromToken,
          toToken,
          amount,
          slippage: slippage || 0.5,
        });
        break;

      case 'uniswap':
        result = await agent.swapOnUniswap({
          fromToken,
          toToken,
          amount,
          slippage: slippage || 0.5,
        });
        break;

      case '1inch':
        result = await agent.swapOn1inch({
          fromToken,
          toToken,
          amount,
          slippage: slippage || 0.5,
        });
        break;

      case 'openocean':
        result = await agent.swapOnOpenOcean({
          fromToken,
          toToken,
          amount,
          slippage: slippage || 0.5,
        });
        break;

      case 'okx':
        result = await agent.executeSwap({
          fromToken,
          toToken,
          amount,
          slippage: slippage || 0.5,
        });
        break;

      default:
        return res.status(400).json({ error: 'Invalid protocol specified' });
    }

    res.json({
      ...result,
      protocol,
    });
  } catch (error) {
    console.error('Error executing swap:', error);
    res.status(500).json({
      error: 'Failed to execute swap',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Get wallet balance
app.get('/api/wallet/balance', async (req: Request, res: Response) => {
  try {
    const { tokenAddress } = req.query;

    if (!tokenAddress || typeof tokenAddress !== 'string') {
      return res.status(400).json({ error: 'Token address required' });
    }

    const balance = await agent.getTokenBalance(tokenAddress);

    res.json({
      tokenAddress,
      balance,
    });
  } catch (error) {
    console.error('Error getting balance:', error);
    res.status(500).json({
      error: 'Failed to get balance',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Get wallet address
app.get('/api/wallet/address', async (req: Request, res: Response) => {
  try {
    const address = await agent.getAddress();
    res.json({ address });
  } catch (error) {
    console.error('Error getting address:', error);
    res.status(500).json({
      error: 'Failed to get address',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Start server
const startServer = async () => {
  try {
    await initializeAgent();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📡 Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
```

## Step 4: Update Frontend Service

Update `src/services/mantleService.ts` in your mobile app to call the backend API:

```typescript
import type { SwapQuote, SwapParams, SwapResult, DEXProtocol } from '../types/mantle';

const BACKEND_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3001';

class MantleSwapService {
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;

    try {
      const response = await fetch(`${BACKEND_URL}/health`);
      if (!response.ok) throw new Error('Backend not available');
      this.initialized = true;
    } catch (error) {
      console.warn('Mantle backend not available:', error);
      throw error;
    }
  }

  async getSwapQuote(params: SwapParams): Promise<SwapQuote> {
    await this.initialize();

    const response = await fetch(`${BACKEND_URL}/api/swap/quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fromToken: params.fromToken,
        toToken: params.toToken,
        amount: params.amount,
        protocol: params.protocol,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get quote');
    }

    return response.json();
  }

  async executeSwap(params: SwapParams): Promise<SwapResult> {
    await this.initialize();

    const response = await fetch(`${BACKEND_URL}/api/swap/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'X-API-Key': 'your-api-key', // Add authentication
      },
      body: JSON.stringify({
        fromToken: params.fromToken,
        toToken: params.toToken,
        amount: params.amount,
        slippage: params.slippage,
        protocol: params.protocol,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to execute swap');
    }

    return response.json();
  }

  async getBestQuote(params: Omit<SwapParams, 'protocol'>): Promise<SwapQuote[]> {
    await this.initialize();

    const response = await fetch(`${BACKEND_URL}/api/swap/best-quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fromToken: params.fromToken,
        toToken: params.toToken,
        amount: params.amount,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get best quote');
    }

    return response.json();
  }

  isAvailable(): boolean {
    return this.initialized;
  }
}

export const mantleSwapService = new MantleSwapService();
```

## Step 5: Update Mobile App Environment

Update `.env` in your mobile app to point to the backend:

```env
# Change this to your backend URL
EXPO_PUBLIC_API_BASE_URL=http://localhost:3001

# Remove these - they should only be in backend
# EXPO_PUBLIC_PRIVATE_KEY=...  ❌ NEVER IN MOBILE APP
```

## Step 6: Run Backend Server

Create `package.json` scripts:

```json
{
  "scripts": {
    "dev": "ts-node src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

Start the backend:

```bash
npm run dev
```

## Step 7: Update TradeScreen

Update `src/screens/TradeScreen.tsx` to enable swap execution:

```typescript
const handleSwap = async () => {
  if (!quote) {
    Alert.alert('Error', 'Please get a quote first');
    return;
  }

  try {
    setLoading(true);

    const result = await executeSwap({
      fromToken: fromToken?.address || '',
      toToken: toToken?.address || '',
      amount: fromValue,
      slippage: 0.5,
      protocol: selectedProtocol,
    });

    if (result) {
      Alert.alert(
        'Swap Successful!',
        `Transaction: ${result.txHash}\n\nSwapped ${result.fromAmount} ${fromToken?.symbol} for ${result.toAmount} ${toToken?.symbol}`,
        [
          {
            text: 'View on Explorer',
            onPress: () => {
              // Open block explorer
              Linking.openURL(`https://explorer.mantle.xyz/tx/${result.txHash}`);
            }
          },
          { text: 'OK' }
        ]
      );

      // Reset form
      setFromValue('');
      setToValue('');
      clearQuote();
    }
  } catch (error) {
    Alert.alert(
      'Swap Failed',
      error instanceof Error ? error.message : 'Unknown error occurred'
    );
  } finally {
    setLoading(false);
  }
};
```

## Production Deployment Checklist

Before deploying to production:

- [ ] **Security**
  - [ ] Implement proper authentication (JWT, API keys)
  - [ ] Add rate limiting to prevent abuse
  - [ ] Use HTTPS/TLS for all API communication
  - [ ] Store private keys in secure environment (AWS Secrets Manager, HashiCorp Vault)
  - [ ] Implement transaction signing with hardware wallets or HSM for large amounts
  - [ ] Add IP whitelisting if possible

- [ ] **Monitoring**
  - [ ] Add logging for all swap transactions
  - [ ] Set up alerts for failed transactions
  - [ ] Monitor wallet balance
  - [ ] Track gas costs and slippage

- [ ] **Error Handling**
  - [ ] Implement retry logic for failed transactions
  - [ ] Add circuit breakers for DEX downtime
  - [ ] Handle insufficient balance errors
  - [ ] Handle network congestion gracefully

- [ ] **Infrastructure**
  - [ ] Deploy to production environment (AWS, GCP, Digital Ocean)
  - [ ] Set up load balancing if needed
  - [ ] Configure auto-scaling
  - [ ] Implement database for transaction history
  - [ ] Add backup wallet for redundancy

- [ ] **Testing**
  - [ ] Test all DEX protocols (Agni, Merchant Moe, Uniswap, 1inch, etc.)
  - [ ] Test with small amounts first
  - [ ] Test error scenarios (insufficient balance, high slippage, network errors)
  - [ ] Load testing for concurrent requests

## Deployment Options

### Option 1: Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Option 2: Render
1. Connect your GitHub repository
2. Create a new Web Service
3. Set environment variables in Render dashboard
4. Deploy

### Option 3: AWS EC2
```bash
# SSH into EC2 instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Install Node.js and dependencies
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2

# Clone and run
git clone your-repo
cd mantle-swap-backend
npm install
npm run build

# Start with PM2
pm2 start dist/server.js --name mantle-backend
pm2 save
pm2 startup
```

## Testing

Test the backend API:

```bash
# Health check
curl http://localhost:3001/health

# Get quote
curl -X POST http://localhost:3001/api/swap/quote \
  -H "Content-Type: application/json" \
  -d '{
    "fromToken": "0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000",
    "toToken": "0x09Bc4E0D864854c6aFB6eB9A9cdF58aC190D0dF9",
    "amount": "1",
    "protocol": "agni"
  }'

# Get best quote
curl -X POST http://localhost:3001/api/swap/best-quote \
  -H "Content-Type: application/json" \
  -d '{
    "fromToken": "0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000",
    "toToken": "0x09Bc4E0D864854c6aFB6eB9A9cdF58aC190D0dF9",
    "amount": "1"
  }'
```

## Support

For issues with:
- **Mantle Agent Kit SDK**: Check [SDK documentation](https://github.com/mantle/agent-kit)
- **DEX Protocol Issues**: Verify token addresses and liquidity
- **Network Issues**: Check Mantle network status
- **Mobile App Connection**: Verify EXPO_PUBLIC_API_BASE_URL is correct

## Next Steps

1. ✅ Backend server running locally
2. ✅ Mobile app connected to backend
3. ⏳ Test swap execution with small amounts
4. ⏳ Deploy backend to production
5. ⏳ Implement authentication and monitoring
6. ⏳ Add transaction history tracking
