export type MantleNetwork = 'mainnet' | 'testnet';

export type DEXProtocol =
  | 'agni'
  | 'merchant-moe'
  | 'uniswap'
  | '1inch'
  | 'openocean'
  | 'okx';

export interface SwapQuote {
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;
  rate: string;
  priceImpact?: string;
  gas?: string;
  protocol?: DEXProtocol;
}

export interface SwapParams {
  fromToken: string;
  toToken: string;
  amount: string;
  slippage?: number;
  protocol?: DEXProtocol;
}

export interface SwapResult {
  txHash: string;
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;
  protocol: DEXProtocol;
}

export interface TokenInfo {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
  balance?: string;
}

// Common Mantle token addresses
export const MANTLE_TOKENS: Record<string, TokenInfo> = {
  MNT: {
    address: '0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000',
    symbol: 'MNT',
    name: 'Mantle',
    decimals: 18,
  },
  USDC: {
    address: '0x09Bc4E0D864854c6aFB6eB9A9cdF58aC190D0dF9',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
  },
  USDT: {
    address: '0x201EBa5CC46D216Ce6DC03F6a759e8E766e956aE',
    symbol: 'USDT',
    name: 'Tether USD',
    decimals: 6,
  },
  WETH: {
    address: '0xdEAddEaDdeadDEadDEADDEAddEADDEAddead1111',
    symbol: 'WETH',
    name: 'Wrapped Ether',
    decimals: 18,
  },
  mETH: {
    address: '0xcDA86A272531e8640cD7F1a92c01839911B90bb0',
    symbol: 'mETH',
    name: 'Mantle Staked Ether',
    decimals: 18,
  },
};
