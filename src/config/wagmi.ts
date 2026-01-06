// Mantle Sepolia (Testnet) configuration
export const MANTLE_SEPOLIA = {
  chainId: 5003,
  name: 'Mantle Sepolia',
  currency: 'MNT',
  explorerUrl: 'https://sepolia.mantlescan.xyz',
  rpcUrl: 'https://rpc.sepolia.mantle.xyz',
};

// Mantle Mainnet configuration (kept for reference)
export const MANTLE_CHAIN = {
  chainId: 5000,
  name: 'Mantle',
  currency: 'MNT',
  explorerUrl: 'https://explorer.mantle.xyz',
  rpcUrl: 'https://rpc.mantle.xyz',
};

// Active chain - using Sepolia testnet
export const ACTIVE_CHAIN = MANTLE_SEPOLIA;
