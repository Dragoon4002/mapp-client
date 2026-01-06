import { AppCard } from '@/components/explorer/AppCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Fonts } from '@/constants/theme';
import {
  allAppsData,
  bettingAppsData,
  defiAppsData,
  gameFiAppsData,
  homePageData,
  trendingTokensData,
  type App,
} from '@/src/data/explorerData';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';
import { WebView } from 'react-native-webview';
// import { Image } from 'react-native-reanimated/lib/typescript/Animated';

type PageType = 'home' | 'all' | 'defi' | 'gamefi' | 'betting' | 'trending' | 'browser' | 'addnew';

export default function ExploreScreen() {
  const colorScheme = useColorScheme();
  const webViewRef = useRef<WebView>(null);
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBrowser, setShowBrowser] = useState(false);
  const [browserUrl, setBrowserUrl] = useState('https://www.mantle.xyz');
  const [currentUrl, setCurrentUrl] = useState('https://www.mantle.xyz');
  const [inputUrl, setInputUrl] = useState('https://www.mantle.xyz');
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const [loading, setLoading] = useState(false);

  const colors = {
    background: colorScheme === 'dark' ? Colors.dark.background : Colors.light.background,
    text: colorScheme === 'dark' ? Colors.dark.text : Colors.light.text,
    border: colorScheme === 'dark' ? '#333' : '#e0e0e0',
    searchBg: colorScheme === 'dark' ? '#1a1a1a' : '#f5f5f5',
  };

  const openBrowser = (url: string) => {
    setCurrentUrl(url);
    setInputUrl(url);
    setCurrentPage('browser');
  };

  const handleNavigate = () => {
    let url = inputUrl.trim();
    if (url && !url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    if (url) {
      setCurrentUrl(url);
      webViewRef.current?.reload();
    }
  };

  const handleGoBack = () => {
    if (canGoBack) {
      webViewRef.current?.goBack();
    }
  };

  const handleGoForward = () => {
    if (canGoForward) {
      webViewRef.current?.goForward();
    }
  };

  const handleRefresh = () => {
    webViewRef.current?.reload();
  };

  const renderHomePage = () => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      {/* Placeholder Text */}
      <View style={styles.headerText}>
        <ThemedText style={styles.placeholderText}>SOME STUPID TEXT</ThemedText>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: colors.searchBg, borderColor: colors.border }]}>
        <IconSymbol name="magnifyingglass" size={20} color="#666" />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search"
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* App List Categories - Grid Layout */}
      <ThemedText style={styles.sectionTitle}>AppList</ThemedText>
      <View style={styles.iconGrid}>
        {homePageData.appList.map((category, index) => {
          const iconName =
            category.route === '/all'
              ? 'square.grid.2x2'
              : category.route === '/defi'
              ? 'chart.line.uptrend.xyaxis'
              : category.route === '/gamefi'
              ? 'gamecontroller'
              : category.route === '/betting'
              ? 'dice'
              : 'sparkles';

          return (
            <TouchableOpacity
              key={category.route}
              style={[styles.iconGridItem, { backgroundColor: colors.searchBg, borderColor: colors.border }]}
              onPress={() => {
                const pageMap: Record<string, PageType> = {
                  '/all': 'all',
                  '/defi': 'defi',
                  '/gamefi': 'gamefi',
                  '/betting': 'betting',
                  '/trending': 'trending',
                  '/addnew': 'addnew',
                };
                setCurrentPage(pageMap[category.route]);
              }}
            >
              <View style={styles.iconBox}>
                <IconSymbol name={iconName as any} size={32} color={Colors.primary} />
              </View>
              <ThemedText style={styles.iconLabel} numberOfLines={2}>
                {category.name}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* This Week's Picks */}
      <ThemedText style={styles.sectionTitle}>This week's picks</ThemedText>
      <View style={styles.picksContainer}>
        {homePageData.trendingTopics.slice(0, 5).map((topic, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.pickCard, { backgroundColor: colors.searchBg, borderColor: colors.border }]}
            onPress={() => openBrowser('https://www.mantle.xyz')}
          >
            <View style={{ width: 50, height: 50, borderRadius: 12, backgroundColor: '#333' }}>
              {/* Image */}
            </View>
            {/* <Image source={{ uri: topic.imageURL }} style={styles.pickIcon} /> */}
            <View style={{ flex: 1, paddingHorizontal: 10 }}>
              <ThemedText style={{ fontSize: 14, fontWeight: '600', textAlign: 'left' }} numberOfLines={2}>
                {topic.topicName}
              </ThemedText>
              <ThemedText style={{ fontSize: 10, lineHeight: 14, fontWeight: '600', textAlign: 'left' }} numberOfLines={2}>
                {topic.description}
              </ThemedText>
            </View>
            <View style={{ width: 30, height: 30, borderRadius: 12, backgroundColor: '#333' }}>
              <IconSymbol name="chevron.right" size={16} color={Colors.dark.text} style={{ alignSelf: 'center', marginTop: 7 }} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );

  const renderAllAppsPage = () => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      {/* <View style={styles.pageHeader}>
        <TouchableOpacity onPress={() => setCurrentPage('home')} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={20} color={colors.text} />
        </TouchableOpacity>
        <ThemedText style={styles.pageTitle}>All Apps</ThemedText>
      </View> */}

      {Object.entries(allAppsData).map(([category, apps]) => (
        <View key={category} style={styles.categorySection}>
          <ThemedText style={styles.categoryTitle}>{category}</ThemedText>
          {apps.map((app, index) => (
            <AppCard key={`${category}-${index}`} app={app} onPress={() => openBrowser(app.url)} />
          ))}
        </View>
      ))}

      <View style={{ height: 100 }} />
    </ScrollView>
  );

  const renderCategoryPage = (title: string, apps: App[]) => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      {/* <View style={styles.pageHeader}>
        <TouchableOpacity onPress={() => setCurrentPage('home')} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={20} color={colors.text} />
        </TouchableOpacity>
        <ThemedText style={styles.pageTitle}>{title}</ThemedText>
      </View> */}

      {apps.map((app, index) => (
        <AppCard key={index} app={app} onPress={() => openBrowser(app.url)} />
      ))}

      <View style={{ height: 100 }} />
    </ScrollView>
  );

  const renderBrowserPage = () => (
    <View style={styles.browserContainer}>
      {/* Browser Controls */}
      <View style={[styles.browserHeader, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View style={styles.browserTopRow}>
          <TouchableOpacity onPress={() => setCurrentPage('home')} style={styles.browserCloseButton}>
            <IconSymbol name="chevron.left" size={20} color={colors.text} />
          </TouchableOpacity>

          <View style={styles.browserNavButtons}>
            <TouchableOpacity
              onPress={handleGoBack}
              disabled={!canGoBack}
              style={[styles.browserNavButton, !canGoBack && styles.navButtonDisabled]}
            >
              <IconSymbol name="chevron.left" size={18} color={canGoBack ? colors.text : '#666'} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleGoForward}
              disabled={!canGoForward}
              style={[styles.browserNavButton, !canGoForward && styles.navButtonDisabled]}
            >
              <IconSymbol name="chevron.right" size={18} color={canGoForward ? colors.text : '#666'} />
            </TouchableOpacity>

            <TouchableOpacity onPress={handleRefresh} style={styles.browserNavButton}>
              <IconSymbol name="arrow.clockwise" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>

          {loading && <ActivityIndicator size="small" color={colors.text} />}
        </View>

        {/* URL Bar */}
        <View style={[styles.browserUrlBar, { backgroundColor: colors.searchBg, borderColor: colors.border }]}>
          <IconSymbol name="magnifyingglass" size={16} color="#666" style={styles.urlSearchIcon} />
          <TextInput
            style={[styles.browserUrlInput, { color: colors.text }]}
            value={inputUrl}
            onChangeText={setInputUrl}
            onSubmitEditing={handleNavigate}
            placeholder="Search or enter website"
            placeholderTextColor="#666"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            returnKeyType="go"
          />
          <TouchableOpacity onPress={handleNavigate} style={styles.urlGoButton}>
            <IconSymbol name="arrow.right.circle.fill" size={22} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* WebView */}
      <WebView
        ref={webViewRef}
        source={{ uri: currentUrl }}
        style={styles.webview}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onNavigationStateChange={(navState) => {
          setCanGoBack(navState.canGoBack);
          setCanGoForward(navState.canGoForward);
          setInputUrl(navState.url);
        }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsBackForwardNavigationGestures={true}
        onShouldStartLoadWithRequest={() => true}
      />
    </View>
  );

  // type PageType = 'home' | 'all' | 'defi' | 'gamefi' | 'betting' | 'trending' | 'browser' | 'nft' | 'addnew';
  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return renderHomePage();
      case 'all':
        return renderAllAppsPage();
      case 'defi':
        return renderCategoryPage('DeFi Apps', defiAppsData.appList);
      case 'gamefi':
        return renderCategoryPage('GameFi Apps', gameFiAppsData.appList);
      case 'betting':
        return renderCategoryPage('Betting Apps', bettingAppsData.appList);
      case 'trending':
        return renderCategoryPage('Trending Tokens', trendingTokensData.appList);
      case 'addnew':
        return renderBrowserPage();
      case 'browser':
        return renderBrowserPage();
      default:
        return renderHomePage();
    }
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header - Hide for browser page */}
      {currentPage !== 'browser' && (
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <ThemedText
            type="title"
            style={{
              fontFamily: Fonts.rounded,
              fontSize: 28,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {currentPage === 'home' ? 
            <TouchableOpacity onPress={() => (null)}></TouchableOpacity> :
            <TouchableOpacity onPress={() => setCurrentPage('home')} style={{ height: 40, width: 30, justifyContent: 'center', alignItems: 'center', marginRight: 10 }}>
              {/* <IconSymbol name="chevron.left" size={20} color={'#999'} /> */}
              <ThemedText style={{ color: '#fff', fontSize: 40 }}>{'‹'}</ThemedText>
            </TouchableOpacity>
            }
            <ThemedText style={{ color: colors.text, fontSize: 28, textAlign: 'center', justifyContent: 'center', alignItems: 'center'}}>{pageName(currentPage)}</ThemedText>
          </ThemedText>
        </View>
      )}

      {/* Content */}
      {renderContent()}
    </ThemedView>
  );
}

const pageName = (page: string) => {
  switch (page) {
    case 'home':
      return 'Explore';
    case 'all':
      return 'All Apps';
    case 'defi':
      return 'DeFi Apps';
    case 'gamefi':
      return 'GameFi Apps';
    case 'betting':
      return 'Betting Apps';
    case 'trending':
      return 'Trending Tokens';
    case 'addnew':
      return 'Add New App';
    case 'browser':
      return 'Browser';
    default:
      return '';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  content: {
    marginTop: 10,
    flex: 1,
    paddingHorizontal: 20,
  },
  headerText:{
    alignItems: 'center',
    paddingVertical: 20,
  },
  placeholderText: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 24,
    paddingHorizontal: 16,
    marginBottom: 24,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    marginTop: 8,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  iconGridItem: {
    flexGrow: 1,
    flexBasis: 0,
    minWidth: 100,
    maxWidth: 120,
    aspectRatio: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLabel: {
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 14,
  },
  picksContainer: {
    flexDirection: 'column',
    gap: 16,
    marginBottom: 24,
  },
  pickCard: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  pickIconPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#333',
  },
  pickIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  categorySection: {
    marginBottom: 32,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  // Browser styles
  browserContainer: {
    flex: 1,
  },
  browserHeader: {
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  browserTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  browserCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  browserNavButtons: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  browserNavButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonDisabled: {
    opacity: 0.3,
  },
  browserUrlBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: 22,
    paddingHorizontal: 16,
    borderWidth: 1,
  },
  urlSearchIcon: {
    marginRight: 8,
  },
  browserUrlInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 8,
  },
  urlGoButton: {
    marginLeft: 8,
  },
  webview: {
    flex: 1,
  },
});
