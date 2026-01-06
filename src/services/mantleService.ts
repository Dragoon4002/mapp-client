import type { SwapQuote, SwapParams, SwapResult, DEXProtocol } from '../types/mantle';

/**
 * Mantle Swap Service
 *
 * This service communicates with the backend API that uses Mantle Agent Kit SDK.
 * All swap operations are executed server-side for security.
 *
 * Backend implementation guide: See BACKEND_IMPLEMENTATION.md
 */

const BACKEND_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3001';
const USE_MOCK_DATA = process.env.EXPO_PUBLIC_USE_MOCK_SWAP === 'true';

class MantleSwapService {
  private appId: string;
  private network: 'mainnet' | 'testnet';
  private initialized = false;
  private backendAvailable = false;

  constructor() {
    this.appId = process.env.EXPO_PUBLIC_APP_ID || '';
    this.network = (process.env.EXPO_PUBLIC_MANTLE_NETWORK as 'mainnet' | 'testnet') || 'mainnet';
  }

  /**
   * Initialize the service and check backend availability
   */
  async initialize(): Promise<void> {
    if (this.initialized) return;

    if (!this.appId) {
      console.warn('Mantle APP_ID not configured. Swap functionality will be limited.');
    }

    // Check if backend is available
    if (!USE_MOCK_DATA) {
      try {
        const response = await fetch(`${BACKEND_URL}/health`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });

        if (response.ok) {
          const data = await response.json();
          this.backendAvailable = true;
          console.log('✅ Mantle backend connected:', data);
        } else {
          console.warn('⚠️ Backend not available, using mock data');
          this.backendAvailable = false;
        }
      } catch (error) {
        console.warn('⚠️ Failed to connect to backend, using mock data:', error);
        this.backendAvailable = false;
      }
    }

    this.initialized = true;
  }

  /**
   * Get swap quote from specified DEX protocol
   */
  async getSwapQuote(params: SwapParams): Promise<SwapQuote> {
    await this.initialize();

    // Use backend API if available
    if (this.backendAvailable && !USE_MOCK_DATA) {
      try {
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
          throw new Error(error.error || 'Failed to get quote from backend');
        }

        return await response.json();
      } catch (error) {
        console.error('Backend quote failed, falling back to mock:', error);
        // Fall through to mock data
      }
    }

    // Mock quote for development/fallback
    return this.getMockQuote(params);
  }

  /**
   * Execute swap on specified DEX protocol
   * MUST be executed on backend for security
   */
  async executeSwap(params: SwapParams): Promise<SwapResult> {
    await this.initialize();

    if (!this.backendAvailable || USE_MOCK_DATA) {
      throw new Error(
        'Backend server not available. Swap execution requires a secure backend server.\n\n' +
        'To enable swaps:\n' +
        '1. Set up backend server (see BACKEND_IMPLEMENTATION.md)\n' +
        '2. Configure EXPO_PUBLIC_API_BASE_URL in .env\n' +
        '3. Ensure backend is running and accessible'
      );
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/swap/execute`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Add authentication if required
          // 'X-API-Key': 'your-api-key',
        },
        body: JSON.stringify({
          fromToken: params.fromToken,
          toToken: params.toToken,
          amount: params.amount,
          slippage: params.slippage || 0.5,
          protocol: params.protocol,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to execute swap');
      }

      return await response.json();
    } catch (error) {
      console.error('Swap execution failed:', error);
      throw error;
    }
  }

  /**
   * Get quotes from multiple DEX aggregators
   * Compares rates across Agni, Merchant Moe, Uniswap, 1inch, etc.
   */
  async getBestQuote(params: Omit<SwapParams, 'protocol'>): Promise<SwapQuote[]> {
    await this.initialize();

    // Use backend API if available
    if (this.backendAvailable && !USE_MOCK_DATA) {
      try {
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
          throw new Error(error.error || 'Failed to get best quote from backend');
        }

        return await response.json();
      } catch (error) {
        console.error('Backend best quote failed, falling back to mock:', error);
        // Fall through to mock data
      }
    }

    // Mock: Get quotes from multiple protocols
    const protocols: DEXProtocol[] = ['agni', 'merchant-moe', 'uniswap', '1inch'];

    const quotes = await Promise.all(
      protocols.map(protocol =>
        this.getMockQuote({ ...params, protocol }).catch(() => null)
      )
    );

    return quotes.filter((q): q is SwapQuote => q !== null);
  }

  /**
   * Check if swap service is available
   */
  isAvailable(): boolean {
    return this.initialized && (this.backendAvailable || USE_MOCK_DATA);
  }

  /**
   * Check if backend is connected
   */
  isBackendConnected(): boolean {
    return this.backendAvailable;
  }

  /**
   * Get mock quote for development/fallback
   */
  private getMockQuote(params: SwapParams): SwapQuote {
    const amount = parseFloat(params.amount);
    const rate = this.getMockRate(params.protocol);
    const toAmount = (amount * rate).toFixed(6);

    return {
      fromToken: params.fromToken,
      toToken: params.toToken,
      fromAmount: params.amount,
      toAmount,
      rate: rate.toString(),
      priceImpact: (Math.random() * 0.5).toFixed(2), // Random 0-0.5%
      gas: Math.floor(150000 + Math.random() * 50000).toString(),
      protocol: params.protocol || 'agni',
    };
  }

  /**
   * Get mock exchange rate (varies slightly by protocol)
   */
  private getMockRate(protocol?: DEXProtocol): number {
    const baseRate = 1850; // 1 ETH = 1850 USDC

    switch (protocol) {
      case 'agni':
        return baseRate * 1.002; // Slightly better rate
      case 'merchant-moe':
        return baseRate * 1.001;
      case 'uniswap':
        return baseRate * 0.999;
      case '1inch':
        return baseRate * 1.003; // Best aggregated rate
      case 'openocean':
        return baseRate * 1.0025;
      case 'okx':
        return baseRate * 1.0015;
      default:
        return baseRate;
    }
  }
}

export const mantleSwapService = new MantleSwapService();
