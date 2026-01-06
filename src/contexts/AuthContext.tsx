import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';
import { ACTIVE_CHAIN } from '../config/wagmi';

interface User {
  email: string;
  username: string;
  publicKey: string;
}

interface TokenBalance {
  symbol: string;
  name: string;
  balance: string;
  address: string;
  decimals: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  checkEmailExists: (email: string) => Promise<boolean>;
  checkUsernameExists: (username: string) => Promise<boolean>;
  signIn: (email: string) => Promise<{ exists: boolean; user?: User }>;
  createAccount: (email: string, username: string) => Promise<User>;
  signOut: () => Promise<void>;
  // Wallet functions
  getPrivateKey: () => Promise<string | null>;
  getNativeBalance: () => Promise<string>;
  getTokenBalances: () => Promise<TokenBalance[]>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Storage keys
const USERS_STORAGE_KEY = '@mantle_users';
const CURRENT_USER_KEY = '@mantle_current_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load current user on mount
  useEffect(() => {
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem(CURRENT_USER_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to load user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Get all registered users
  const getAllUsers = async (): Promise<Record<string, User>> => {
    try {
      const usersJson = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      return usersJson ? JSON.parse(usersJson) : {};
    } catch (error) {
      console.error('Failed to get users:', error);
      return {};
    }
  };

  // Check if email already exists
  const checkEmailExists = useCallback(async (email: string): Promise<boolean> => {
    const users = await getAllUsers();
    return Object.values(users).some((u) => u.email.toLowerCase() === email.toLowerCase());
  }, []);

  // Check if username is taken
  const checkUsernameExists = useCallback(async (username: string): Promise<boolean> => {
    const users = await getAllUsers();
    return Object.values(users).some(
      (u) => u.username.toLowerCase() === username.toLowerCase()
    );
  }, []);

  // Sign in with email
  const signIn = useCallback(async (email: string): Promise<{ exists: boolean; user?: User }> => {
    const users = await getAllUsers();
    const existingUser = Object.values(users).find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      // User exists, log them in
      setUser(existingUser);
      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(existingUser));
      return { exists: true, user: existingUser };
    }

    // User doesn't exist, needs to create account
    return { exists: false };
  }, []);

  // Generate key pair for new user
  const generateKeyPair = async (): Promise<{ publicKey: string; privateKey: string }> => {
    // Generate a random 32-byte private key
    const randomBytes = await Crypto.getRandomBytesAsync(32);
    const privateKey = Array.from(randomBytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');

    // Derive public key (simplified - in production use proper elliptic curve)
    const publicKeyHash = await Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      privateKey
    );
    const publicKey = `0x${publicKeyHash.slice(0, 40)}`;

    return { publicKey, privateKey };
  };

  // Create new account
  const createAccount = useCallback(async (email: string, username: string): Promise<User> => {
    // Check if username is already taken
    const usernameExists = await checkUsernameExists(username);
    if (usernameExists) {
      throw new Error('Username is already taken');
    }

    // Generate key pair
    const { publicKey, privateKey } = await generateKeyPair();

    // Create user object
    const newUser: User = {
      email: email.toLowerCase(),
      username,
      publicKey,
    };

    // Store private key securely
    await SecureStore.setItemAsync(`pk_${username}`, privateKey);

    // Store user in users list
    const users = await getAllUsers();
    users[username] = newUser;
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

    // Set as current user
    setUser(newUser);
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

    console.log('✅ Account created:', { email, username, publicKey });

    return newUser;
  }, [checkUsernameExists]);

  // Sign out
  const signOut = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
    console.log('✅ User signed out');
  }, []);

  // Get private key for current user
  const getPrivateKey = useCallback(async (): Promise<string | null> => {
    if (!user) return null;
    try {
      const privateKey = await SecureStore.getItemAsync(`pk_${user.username}`);
      return privateKey ? `0x${privateKey}` : null;
    } catch (error) {
      console.error('Failed to get private key:', error);
      return null;
    }
  }, [user]);

  // Get native MNT balance from Mantle Sepolia
  const getNativeBalance = useCallback(async (): Promise<string> => {
    if (!user) return '0';

    try {
      const response = await fetch(ACTIVE_CHAIN.rpcUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'eth_getBalance',
          params: [user.publicKey, 'latest'],
          id: 1,
        }),
      });

      const data = await response.json();
      if (data.result) {
        const balanceWei = BigInt(data.result);
        const balanceEth = Number(balanceWei) / 1e18;
        return balanceEth.toFixed(6);
      }
      return '0';
    } catch (error) {
      console.error('Failed to fetch native balance:', error);
      return '0';
    }
  }, [user]);

  // Get token balances (ERC20 tokens on Mantle Sepolia)
  const getTokenBalances = useCallback(async (): Promise<TokenBalance[]> => {
    if (!user) return [];

    // Common tokens on Mantle Sepolia (testnet)
    const tokens = [
      { address: '0xdEAddEaDdeadDEadDEADDEAddEADDEAddead1111', symbol: 'WETH', name: 'Wrapped Ether', decimals: 18 },
      { address: '0x201EBa5CC46D216Ce6DC03F6a759e8E766e956aE', symbol: 'USDT', name: 'Tether USD', decimals: 6 },
      { address: '0x09Bc4E0D864854c6aFB6eB9A9cdF58aC190D0dF9', symbol: 'USDC', name: 'USD Coin', decimals: 6 },
    ];

    const balances: TokenBalance[] = [];

    for (const token of tokens) {
      try {
        // ERC20 balanceOf(address) function selector
        const data = `0x70a08231000000000000000000000000${user.publicKey.slice(2)}`;

        const response = await fetch(ACTIVE_CHAIN.rpcUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            method: 'eth_call',
            params: [{ to: token.address, data }, 'latest'],
            id: 1,
          }),
        });

        const result = await response.json();
        if (result.result && result.result !== '0x') {
          const balanceRaw = BigInt(result.result);
          const balance = Number(balanceRaw) / Math.pow(10, token.decimals);
          balances.push({
            ...token,
            balance: balance.toFixed(token.decimals === 18 ? 6 : 2),
          });
        } else {
          balances.push({ ...token, balance: '0' });
        }
      } catch (error) {
        console.error(`Failed to fetch ${token.symbol} balance:`, error);
        balances.push({ ...token, balance: '0' });
      }
    }

    return balances;
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        checkEmailExists,
        checkUsernameExists,
        signIn,
        createAccount,
        signOut,
        getPrivateKey,
        getNativeBalance,
        getTokenBalances,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
