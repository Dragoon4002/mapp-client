import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, SearchInput } from '../components/common';
import { PinnedApp } from '../components/search/PinnedApp';
import { WeeklyPickItem } from '../components/search/WeeklyPickItem';
import { TrendingTokenItem } from '../components/trade/TrendingTokenItem';
import { Theme } from '../constants/theme';
import { PinnedApp as PinnedAppType, WeeklyPick, Token } from '../types';
import ExploreScreen from '@/app/(tabs)/explore';

export const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const pinnedApps: PinnedAppType[] = [
    { id: '1', name: 'Apps', icon: '📱' },
    { id: '2', name: 'Browser', icon: '🌐' },
    { id: '3', name: 'Verify', icon: '✓' },
  ];

  const weeklyPicks: WeeklyPick[] = [
    { id: '1', name: 'Rips', description: 'Pull mystery coins', icon: '📊' },
    { id: '2', name: 'Perps', description: 'Trade global markets', icon: '📈' },
    { id: '3', name: 'Framedl', description: 'Daily wordle game mini ...', icon: '🎮' },
  ];

  const trendingCoins: Token[] = [
    {
      id: '1',
      name: 'Virtual Protocol',
      symbol: 'VIRTUAL',
      price: '$589.67M',
      marketCap: '$589.67M',
      holders: '',
      pnl: '',
      change24h: '7.16%',
      image: 'https://i.pravatar.cc/150?img=40',
    },
    {
      id: '2',
      name: 'Aerodrome',
      symbol: 'AERO',
      price: '$527.21M',
      marketCap: '$527.21M',
      holders: '',
      pnl: '',
      change24h: '6.61%',
      image: 'https://i.pravatar.cc/150?img=41',
    },
    {
      id: '3',
      name: 'Brett',
      symbol: 'BRETT',
      price: '$200.97M',
      marketCap: '$200.97M',
      holders: '',
      pnl: '',
      change24h: '5.23%',
      image: 'https://i.pravatar.cc/150?img=42',
    },
  ];

  // return (
  //   <View style={styles.container}>
  //     {/* Header */}
  //     <View style={styles.header}>
  //       <Avatar source={{ uri: 'https://i.pravatar.cc/150?img=5' }} size={48} />
  //       <Text style={styles.title}>Search</Text>
  //       <TouchableOpacity>
  //         <Ionicons name="chatbubble-outline" size={24} color={Theme.colors.text.primary} />
  //       </TouchableOpacity>
  //     </View>

  //     <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
  //       {/* Search Input */}
  //       <View style={styles.searchContainer}>
  //         <SearchInput
  //           value={searchQuery}
  //           onChangeText={setSearchQuery}
  //           placeholder="Search anything"
  //         />
  //       </View>

  //       {/* Pinned Section */}
  //       <View style={styles.section}>
  //         <View style={styles.sectionHeader}>
  //           <Text style={styles.sectionTitle}>Pinned</Text>
  //           <Ionicons name="chevron-forward" size={20} color={Theme.colors.text.secondary} />
  //         </View>
  //         <View style={styles.pinnedGrid}>
  //           {pinnedApps.map((app) => (
  //             <PinnedApp key={app.id} app={app} />
  //           ))}
  //         </View>
  //       </View>

  //       {/* This Week's Picks */}
  //       <View style={styles.section}>
  //         <Text style={styles.sectionTitle}>This week's picks</Text>
  //         {weeklyPicks.map((pick) => (
  //           <WeeklyPickItem key={pick.id} pick={pick} />
  //         ))}
  //       </View>

  //       {/* Trending Coins */}
  //       {/* <View style={styles.section}>
  //         <Text style={styles.sectionTitle}>Trending coins</Text>
  //         {trendingCoins.map((token) => (
  //           <TrendingTokenItem key={token.id} token={token} />
  //         ))}
  //       </View> */}
  //     </ScrollView>
  //   </View>
  // );
  return(
    <ExploreScreen />
  )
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
  title: {
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
    flex: 1,
    marginLeft: Theme.spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.lg,
  },
  section: {
    marginBottom: Theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  pinnedGrid: {
    flexDirection: 'row',
    gap: Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.md,
  },
});
