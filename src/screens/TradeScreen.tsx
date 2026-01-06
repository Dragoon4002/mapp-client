import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, IconButton, Button, WalletGuard } from '../components/common';
import { SwapCard } from '../components/trade/SwapCard';
import { TrendingTokenItem } from '../components/trade/TrendingTokenItem';
import { Theme } from '../constants/theme';
import { Token } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { MANTLE_TOKENS, type DEXProtocol } from '../types/mantle';

interface DemoQuote {
  fromAmount: string;
  toAmount: string;
  rate: string;
  priceImpact: string;
  gas: string;
  protocol: DEXProtocol;
}

const TradeScreenContent = () => {
  const [fromValue, setFromValue] = useState('');
  const [toValue, setToValue] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProtocol, setSelectedProtocol] = useState<DEXProtocol>('agni');
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState<DemoQuote | null>(null);

  // Default tokens
  const [fromToken] = useState(MANTLE_TOKENS.USDC.address);
  const [toToken] = useState(MANTLE_TOKENS.WETH.address);

  const { user, signOut } = useAuth();

  // Demo exchange rates
  const demoRates: Record<DEXProtocol, number> = {
    'agni': 0.000385,
    'merchant-moe': 0.000382,
    'uniswap': 0.000380,
    '1inch': 0.000384,
    'openocean': 0.000383,
    'okx': 0.000381,
  };

  // Simulate quote fetching when amount changes
  useEffect(() => {
    if (!fromValue || parseFloat(fromValue) === 0) {
      setQuote(null);
      setToValue('');
      return;
    }

    const timer = setTimeout(() => {
      handleGetQuote();
    }, 500);

    return () => clearTimeout(timer);
  }, [fromValue, selectedProtocol]);

  const handleGetQuote = async () => {
    if (!fromValue || parseFloat(fromValue) === 0) {
      return;
    }

    setLoading(true);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const rate = demoRates[selectedProtocol];
    const outputAmount = (parseFloat(fromValue) * rate).toFixed(8);

    const newQuote: DemoQuote = {
      fromAmount: fromValue,
      toAmount: outputAmount,
      rate: rate.toString(),
      priceImpact: (Math.random() * 0.5).toFixed(2),
      gas: `${(Math.random() * 0.001 + 0.0005).toFixed(4)} MNT`,
      protocol: selectedProtocol,
    };

    setQuote(newQuote);
    setToValue(outputAmount);
    setLoading(false);
  };

  const handleSwap = async () => {
    if (!quote) {
      Alert.alert('Error', 'Please get a quote first');
      return;
    }

    const fromTokenInfo = Object.values(MANTLE_TOKENS).find(t => t.address === fromToken);
    const toTokenInfo = Object.values(MANTLE_TOKENS).find(t => t.address === toToken);

    Alert.alert(
      'Demo Mode',
      `This is a demo swap preview:\n\n` +
      `${fromValue} ${fromTokenInfo?.symbol} → ${toValue} ${toTokenInfo?.symbol}\n\n` +
      `Rate: 1 ${fromTokenInfo?.symbol} = ${quote.rate} ${toTokenInfo?.symbol}\n` +
      `Price Impact: ${quote.priceImpact}%\n` +
      `Est. Gas: ${quote.gas}\n` +
      `Protocol: ${selectedProtocol.toUpperCase()}\n\n` +
      `⚠️ Real swaps require wallet integration.`,
      [{ text: 'OK' }]
    );
  };

  const mockTokens: Token[] = [
    {
      id: '1',
      name: 'Zora',
      symbol: 'ZORA',
      price: '$193.28M',
      marketCap: '$193.28M',
      holders: '',
      pnl: '',
      change24h: '6.43%',
      image: 'https://i.pravatar.cc/150?img=10',
    },
    {
      id: '2',
      name: 'jeffkirdeikis',
      symbol: 'JEFF',
      price: '$169.32K',
      marketCap: '$169.32K',
      holders: '',
      pnl: '',
      change24h: '2137.80%',
      image: 'https://i.pravatar.cc/150?img=11',
    },
    {
      id: '3',
      name: 'thenickshirley',
      symbol: 'NICK',
      price: '$4.62M',
      marketCap: '$4.62M',
      holders: '',
      pnl: '',
      change24h: '-43.46%',
      image: 'https://i.pravatar.cc/150?img=12',
    },
    {
      id: '4',
      name: 'Aerodrome',
      symbol: 'AERO',
      price: '$527.21M',
      marketCap: '$527.21M',
      holders: '',
      pnl: '',
      change24h: '6.61%',
      image: 'https://i.pravatar.cc/150?img=13',
    },
    {
      id: '5',
      name: 'Limitless Officia...',
      symbol: 'LMT',
      price: '$21.11M',
      marketCap: '$21.11M',
      holders: '',
      pnl: '',
      change24h: '-1.77%',
      image: 'https://i.pravatar.cc/150?img=14',
    },
  ];

  const protocols: { id: DEXProtocol; name: string }[] = [
    { id: 'agni', name: 'Agni' },
    { id: 'merchant-moe', name: 'Moe' },
    { id: 'uniswap', name: 'Uniswap' },
    { id: '1inch', name: '1inch' },
  ];

  const formatAddress = (addr: string) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Avatar source={{ uri: 'https://i.pravatar.cc/150?img=5' }} size={48} />
        <View style={styles.headerCenter}>
          <Text style={styles.title}>Trade</Text>
          {user && (
            <Text style={styles.walletAddress}>{formatAddress(user.publicKey)}</Text>
          )}
        </View>
        <IconButton onPress={signOut}>
          <Ionicons name="power-outline" size={24} color={Theme.colors.text.primary} />
        </IconButton>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Swap Cards */}
        <View style={styles.swapContainer}>
          <SwapCard
            value={fromValue}
            onValueChange={setFromValue}
            tokenSymbol={Object.values(MANTLE_TOKENS).find(t => t.address === fromToken)?.symbol || "USDC"}
            tokenIcon="https://i.pravatar.cc/150?img=20"
            balance="0.00"
            onTokenSelect={() => {}}
          />

          <TouchableOpacity style={styles.swapButton} activeOpacity={0.7}>
            <Ionicons name="swap-vertical" size={20} color={Theme.colors.text.primary} />
          </TouchableOpacity>

          <SwapCard
            value={toValue}
            onValueChange={setToValue}
            tokenSymbol={Object.values(MANTLE_TOKENS).find(t => t.address === toToken)?.symbol || "WETH"}
            tokenIcon="https://i.pravatar.cc/150?img=21"
            balance="0.00"
            onTokenSelect={() => {}}
          />
        </View>

        {/* Protocol Selection */}
        <View style={styles.protocolSection}>
          <Text style={styles.protocolTitle}>DEX Protocol</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.protocolList}>
            {protocols.map((protocol) => (
              <TouchableOpacity
                key={protocol.id}
                style={[
                  styles.protocolButton,
                  selectedProtocol === protocol.id && styles.activeProtocol,
                ]}
                onPress={() => setSelectedProtocol(protocol.id)}
              >
                <Text
                  style={[
                    styles.protocolText,
                    selectedProtocol === protocol.id && styles.activeProtocolText,
                  ]}
                >
                  {protocol.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Quote Information */}
        {loading && (
          <View style={styles.quoteContainer}>
            <ActivityIndicator size="small" color={Theme.colors.accent.blue} />
            <Text style={styles.quoteText}>Fetching best price...</Text>
          </View>
        )}

        {quote && !loading && (
          <View style={styles.quoteContainer}>
            <View style={styles.quoteRow}>
              <Text style={styles.quoteLabel}>Rate:</Text>
              <Text style={styles.quoteValue}>1 USDC = {quote.rate} WETH</Text>
            </View>
            <View style={styles.quoteRow}>
              <Text style={styles.quoteLabel}>Price Impact:</Text>
              <Text style={[styles.quoteValue, styles.impactValue]}>
                {quote.priceImpact}%
              </Text>
            </View>
            <View style={styles.quoteRow}>
              <Text style={styles.quoteLabel}>Est. Gas:</Text>
              <Text style={styles.quoteValue}>{quote.gas}</Text>
            </View>
            <View style={styles.quoteRow}>
              <Text style={styles.quoteLabel}>Via:</Text>
              <Text style={styles.quoteValue}>{quote.protocol.toUpperCase()}</Text>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            title={quote ? 'Swap (Demo)' : 'Get Quote'}
            onPress={quote ? handleSwap : handleGetQuote}
            variant="primary"
            size="medium"
            loading={loading}
            disabled={!fromValue || parseFloat(fromValue) === 0}
          />
        </View>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Ionicons name="information-circle" size={20} color={Theme.colors.accent.blue} />
          <Text style={styles.infoText}>
            Demo mode - Real swaps require full wallet integration with transaction signing.
          </Text>
        </View>

        {/* Trending Section */}
        <View style={styles.trendingSection}>
          <Text style={styles.sectionTitle}>Trending</Text>

          {/* Filters */}
          <View style={styles.filters}>
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === 'all' && styles.activeFilter]}
              onPress={() => setActiveFilter('all')}
            >
              <Ionicons name="menu" size={16} color={Theme.colors.text.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === 'creators' && styles.activeFilter]}
              onPress={() => setActiveFilter('creators')}
            >
              <Ionicons name="person" size={14} color={Theme.colors.text.primary} />
              <Text style={styles.filterText}>Creators</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === 'posts' && styles.activeFilter]}
              onPress={() => setActiveFilter('posts')}
            >
              <Ionicons name="image" size={14} color={Theme.colors.text.primary} />
              <Text style={styles.filterText}>Posts</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, activeFilter === 'memes' && styles.activeFilter]}
              onPress={() => setActiveFilter('memes')}
            >
              <Ionicons name="notifications" size={14} color={Theme.colors.text.primary} />
              <Text style={styles.filterText}>Memes</Text>
            </TouchableOpacity>
          </View>

          {/* Token List */}
          {mockTokens.map((token) => (
            <TrendingTokenItem key={token.id} token={token} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
    textAlign: 'center',
  },
  walletAddress: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.secondary,
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  swapContainer: {
    paddingVertical: Theme.spacing.md,
    gap: Theme.spacing.md,
  },
  swapButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.surfaceDark,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: -20,
    zIndex: 1,
    borderWidth: 4,
    borderColor: Theme.colors.background,
  },
  protocolSection: {
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  protocolTitle: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.sm,
  },
  protocolList: {
    flexDirection: 'row',
  },
  protocolButton: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceLight,
    marginRight: Theme.spacing.sm,
  },
  activeProtocol: {
    backgroundColor: Theme.colors.accent.blue,
  },
  protocolText: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  activeProtocolText: {
    color: Theme.colors.text.primary,
    fontWeight: Theme.fontWeight.semibold,
  },
  quoteContainer: {
    marginHorizontal: Theme.spacing.md,
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.md,
  },
  quoteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.sm,
  },
  quoteLabel: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  quoteValue: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.primary,
    fontWeight: Theme.fontWeight.medium,
  },
  quoteText: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
    marginTop: Theme.spacing.sm,
  },
  impactValue: {
    color: Theme.colors.accent.orange,
  },
  actionButtons: {
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    marginHorizontal: Theme.spacing.md,
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.accent.blue + '20',
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.lg,
  },
  infoText: {
    flex: 1,
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.secondary,
  },
  trendingSection: {
    marginTop: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  filters: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: Theme.colors.surfaceLight,
  },
  activeFilter: {
    backgroundColor: Theme.colors.button.primary,
  },
  filterText: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.primary,
  },
});

// Export wrapped with WalletGuard to require authentication
export const TradeScreen = () => (
  <WalletGuard message="Sign in to trade tokens on Mantle Network">
    <TradeScreenContent />
  </WalletGuard>
);
