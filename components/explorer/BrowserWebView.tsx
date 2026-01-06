import React, { useRef, useState } from 'react';
import { View, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, Platform, useColorScheme } from 'react-native';
import { WebView } from 'react-native-webview';

import { Colors } from '@/constants/theme';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface BrowserWebViewProps {
  initialUrl?: string;
  onClose: () => void;
}

export function BrowserWebView({ initialUrl = 'https://www.mantle.xyz', onClose }: BrowserWebViewProps) {
  const webViewRef = useRef<WebView>(null);
  const colorScheme = useColorScheme();
  const [currentUrl, setCurrentUrl] = useState(initialUrl);
  const [inputUrl, setInputUrl] = useState(initialUrl);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const [loading, setLoading] = useState(false);

  const colors = {
    background: colorScheme === 'dark' ? Colors.dark.background : Colors.light.background,
    text: colorScheme === 'dark' ? Colors.dark.text : Colors.light.text,
    border: colorScheme === 'dark' ? '#333' : '#ddd',
    inputBg: colorScheme === 'dark' ? '#1a1a1a' : '#f5f5f5',
    iconColor: colorScheme === 'dark' ? '#fff' : '#000',
  };

  const handleNavigate = () => {
    let url = inputUrl.trim();

    // Add https:// if no protocol specified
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

  return (
    <ThemedView style={styles.container}>
      {/* Header with navigation controls */}
      <View style={[styles.header, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View style={styles.topRow}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <IconSymbol name="xmark" size={20} color={colors.iconColor} />
          </TouchableOpacity>

          <View style={styles.navigationButtons}>
            <TouchableOpacity
              onPress={handleGoBack}
              disabled={!canGoBack}
              style={[styles.navButton, !canGoBack && styles.navButtonDisabled]}
            >
              <IconSymbol name="chevron.left" size={20} color={canGoBack ? colors.iconColor : '#666'} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleGoForward}
              disabled={!canGoForward}
              style={[styles.navButton, !canGoForward && styles.navButtonDisabled]}
            >
              <IconSymbol name="chevron.right" size={20} color={canGoForward ? colors.iconColor : '#666'} />
            </TouchableOpacity>

            <TouchableOpacity onPress={handleRefresh} style={styles.navButton}>
              <IconSymbol name="arrow.clockwise" size={20} color={colors.iconColor} />
            </TouchableOpacity>
          </View>

          {loading && <ActivityIndicator size="small" color={colors.iconColor} />}
        </View>

        {/* URL input bar */}
        <View style={[styles.urlBar, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
          <IconSymbol name="magnifyingglass" size={16} color="#666" style={styles.searchIcon} />
          <TextInput
            style={[styles.urlInput, { color: colors.text }]}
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
          <TouchableOpacity onPress={handleNavigate} style={styles.goButton}>
            <IconSymbol name="arrow.right.circle.fill" size={24} color={Colors.primary} />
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
        // Security and functionality settings
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsBackForwardNavigationGestures={true}
        // Allow opening links in the same webview
        onShouldStartLoadWithRequest={(request) => {
          // Allow all navigation within the webview
          return true;
        }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 50 : 10,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navigationButtons: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  navButton: {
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
  urlBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: 22,
    paddingHorizontal: 16,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  urlInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 8,
  },
  goButton: {
    marginLeft: 8,
  },
  webview: {
    flex: 1,
  },
});
