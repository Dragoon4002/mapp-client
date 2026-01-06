import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../components/common';
import { NotificationItem } from '../components/notifications/NotificationItem';
import { Theme } from '../constants/theme';
import { Notification } from '../types';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

interface ApiTestResult {
  endpoint: string;
  status: 'idle' | 'loading' | 'success' | 'error';
  data?: any;
  error?: string;
}

export const NotificationsScreen = () => {
  const [testResults, setTestResults] = useState<ApiTestResult[]>([]);
  const [activeTest, setActiveTest] = useState<string | null>(null);

  const mockNotifications: Notification[] = [
    {
      id: '1',
      type: 'follow',
      user: {
        username: 'Zarah',
        avatar: 'https://i.pravatar.cc/150?img=50',
      },
      message: 'Zarah started following you',
      timestamp: '2h ago',
      read: false,
    },
    {
      id: '2',
      type: 'like',
      user: {
        username: 'Ifewasabi',
        avatar: 'https://i.pravatar.cc/150?img=51',
      },
      message: 'Ifewasabi liked your cast',
      content: 'Gm guys, just landed downloaded the app',
      timestamp: '5h ago',
      read: false,
    },
  ];

  const testApi = async (name: string, endpoint: string, method: string = 'GET', body?: any) => {
    setActiveTest(name);

    try {
      const url = `${API_BASE_URL}${endpoint}`;
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      if (body) {
        options.body = JSON.stringify(body);
      }

      const response = await fetch(url, options);
      const data = await response.json();

      const result: ApiTestResult = {
        endpoint: name,
        status: response.ok ? 'success' : 'error',
        data: response.ok ? data : undefined,
        error: !response.ok ? `HTTP ${response.status}` : undefined,
      };

      setTestResults(prev => {
        const filtered = prev.filter(r => r.endpoint !== name);
        return [result, ...filtered];
      });

      if (response.ok) {
        Alert.alert(
          `${name} - Success`,
          JSON.stringify(data, null, 2).substring(0, 500) + (JSON.stringify(data).length > 500 ? '...' : ''),
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert(`${name} - Error`, `HTTP ${response.status}`);
      }
    } catch (error: any) {
      const result: ApiTestResult = {
        endpoint: name,
        status: 'error',
        error: error.message || 'Network error',
      };

      setTestResults(prev => {
        const filtered = prev.filter(r => r.endpoint !== name);
        return [result, ...filtered];
      });

      Alert.alert(`${name} - Error`, error.message || 'Network error');
    } finally {
      setActiveTest(null);
    }
  };

  const apiTests = [
    { name: 'Health Check', endpoint: '/', method: 'GET' },
    { name: 'Get Feed', endpoint: API_ENDPOINTS.FEED, method: 'GET' },
    { name: 'Get Explore Feed', endpoint: API_ENDPOINTS.FEED_EXPLORE, method: 'GET' },
    { name: 'Get All Users', endpoint: API_ENDPOINTS.USERS, method: 'GET' },
    { name: 'Get User (alice)', endpoint: API_ENDPOINTS.USER_BY_USERNAME('alice'), method: 'GET' },
    { name: 'Get User Stats (alice)', endpoint: API_ENDPOINTS.USER_STATS('alice'), method: 'GET' },
    { name: 'Get User Posts (alice)', endpoint: API_ENDPOINTS.USER_POSTS('alice'), method: 'GET' },
  ];

  const getStatusColor = (status: ApiTestResult['status']) => {
    switch (status) {
      case 'success': return '#22c55e';
      case 'error': return '#ef4444';
      case 'loading': return '#f59e0b';
      default: return Theme.colors.text.secondary;
    }
  };

  const getStatusIcon = (status: ApiTestResult['status']) => {
    switch (status) {
      case 'success': return 'checkmark-circle';
      case 'error': return 'close-circle';
      case 'loading': return 'sync';
      default: return 'ellipse-outline';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Avatar source={{ uri: 'https://i.pravatar.cc/150?img=5' }} size={48} />
        <Text style={styles.title}>API Tester</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => setTestResults([])}>
            <Ionicons name="refresh-outline" size={24} color={Theme.colors.text.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* API Base URL Display */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Server Connection</Text>
          <View style={styles.urlContainer}>
            <Ionicons name="server-outline" size={20} color={Theme.colors.primary} />
            <Text style={styles.urlText}>{API_BASE_URL}</Text>
          </View>
        </View>

        {/* API Test Buttons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Test Endpoints</Text>
          <View style={styles.buttonGrid}>
            {apiTests.map((test) => {
              const result = testResults.find(r => r.endpoint === test.name);
              const isLoading = activeTest === test.name;

              return (
                <TouchableOpacity
                  key={test.name}
                  style={[
                    styles.testButton,
                    result?.status === 'success' && styles.testButtonSuccess,
                    result?.status === 'error' && styles.testButtonError,
                  ]}
                  onPress={() => testApi(test.name, test.endpoint, test.method)}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color={Theme.colors.primary} />
                  ) : (
                    <>
                      <Ionicons
                        name={getStatusIcon(result?.status || 'idle') as any}
                        size={18}
                        color={getStatusColor(result?.status || 'idle')}
                      />
                      <Text style={styles.testButtonText}>{test.name}</Text>
                      <Text style={styles.testButtonMethod}>{test.method}</Text>
                    </>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Dynamic Post Tests (need a post ID first) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Post Operations</Text>
          <Text style={styles.sectionSubtitle}>First fetch the feed to get post IDs</Text>
          <View style={styles.buttonGrid}>
            <TouchableOpacity
              style={styles.testButton}
              onPress={async () => {
                // First get a post ID from feed
                try {
                  const feedResponse = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FEED}`);
                  const feedData = await feedResponse.json();
                  if (feedData.data && feedData.data.length > 0) {
                    const postId = feedData.data[0].postId;
                    testApi('Get Post', API_ENDPOINTS.POST_BY_ID(postId), 'GET');
                  } else {
                    Alert.alert('Error', 'No posts found');
                  }
                } catch (error: any) {
                  Alert.alert('Error', error.message);
                }
              }}
            >
              <Ionicons name="document-text-outline" size={18} color={Theme.colors.text.secondary} />
              <Text style={styles.testButtonText}>Get First Post</Text>
              <Text style={styles.testButtonMethod}>GET</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.testButton}
              onPress={async () => {
                try {
                  const feedResponse = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FEED}`);
                  const feedData = await feedResponse.json();
                  if (feedData.data && feedData.data.length > 0) {
                    const postId = feedData.data[0].postId;
                    testApi('Get Comments', API_ENDPOINTS.POST_COMMENTS(postId), 'GET');
                  } else {
                    Alert.alert('Error', 'No posts found');
                  }
                } catch (error: any) {
                  Alert.alert('Error', error.message);
                }
              }}
            >
              <Ionicons name="chatbubbles-outline" size={18} color={Theme.colors.text.secondary} />
              <Text style={styles.testButtonText}>Get Comments</Text>
              <Text style={styles.testButtonMethod}>GET</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.testButton}
              onPress={async () => {
                try {
                  const feedResponse = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FEED}`);
                  const feedData = await feedResponse.json();
                  if (feedData.data && feedData.data.length > 0) {
                    const postId = feedData.data[0].postId;
                    testApi('Get Engagement', API_ENDPOINTS.POST_ENGAGEMENT(postId), 'GET');
                  } else {
                    Alert.alert('Error', 'No posts found');
                  }
                } catch (error: any) {
                  Alert.alert('Error', error.message);
                }
              }}
            >
              <Ionicons name="stats-chart-outline" size={18} color={Theme.colors.text.secondary} />
              <Text style={styles.testButtonText}>Get Engagement</Text>
              <Text style={styles.testButtonMethod}>GET</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.testButton}
              onPress={async () => {
                try {
                  const feedResponse = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FEED}`);
                  const feedData = await feedResponse.json();
                  const usersResponse = await fetch(`${API_BASE_URL}${API_ENDPOINTS.USERS}`);
                  const usersData = await usersResponse.json();

                  if (feedData.data?.length > 0 && usersData?.length > 0) {
                    const postId = feedData.data[0].postId;
                    const userId = usersData[0].userId;
                    testApi('Like Post', API_ENDPOINTS.POST_LIKE(postId), 'POST', { userId });
                  } else {
                    Alert.alert('Error', 'No posts or users found');
                  }
                } catch (error: any) {
                  Alert.alert('Error', error.message);
                }
              }}
            >
              <Ionicons name="heart-outline" size={18} color={Theme.colors.text.secondary} />
              <Text style={styles.testButtonText}>Like Post</Text>
              <Text style={styles.testButtonMethod}>POST</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.testButton}
              onPress={async () => {
                try {
                  const usersResponse = await fetch(`${API_BASE_URL}${API_ENDPOINTS.USERS}`);
                  const usersData = await usersResponse.json();

                  if (usersData?.length > 0) {
                    const userId = usersData[0].userId;
                    const newPost = {
                      creatorAddress: userId,
                      creatorName: usersData[0].username,
                      postType: 'NORMAL',
                      text: `Test post from Expo Go at ${new Date().toLocaleTimeString()}`,
                      visibility: 'PUBLIC',
                    };
                    testApi('Create Post', API_ENDPOINTS.POSTS, 'POST', newPost);
                  } else {
                    Alert.alert('Error', 'No users found');
                  }
                } catch (error: any) {
                  Alert.alert('Error', error.message);
                }
              }}
            >
              <Ionicons name="create-outline" size={18} color={Theme.colors.text.secondary} />
              <Text style={styles.testButtonText}>Create Post</Text>
              <Text style={styles.testButtonMethod}>POST</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Test Results Summary */}
        {testResults.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Results</Text>
            {testResults.slice(0, 5).map((result, index) => (
              <View key={`${result.endpoint}-${index}`} style={styles.resultItem}>
                <Ionicons
                  name={getStatusIcon(result.status) as any}
                  size={20}
                  color={getStatusColor(result.status)}
                />
                <Text style={styles.resultText}>{result.endpoint}</Text>
                <Text style={[styles.resultStatus, { color: getStatusColor(result.status) }]}>
                  {result.status === 'success' ? 'OK' : result.error || result.status}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          {mockNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onFollowPress={() => {}}
            />
          ))}
        </View>

        <View style={{ height: 100 }} />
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
  headerActions: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.sm,
  },
  sectionSubtitle: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.sm,
  },
  urlContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    gap: Theme.spacing.sm,
  },
  urlText: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.primary,
    fontFamily: 'monospace',
    flex: 1,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.sm,
  },
  testButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    gap: Theme.spacing.xs,
    minWidth: '45%',
    flex: 1,
  },
  testButtonSuccess: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
  },
  testButtonError: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  testButtonText: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.primary,
    flex: 1,
  },
  testButtonMethod: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.secondary,
    backgroundColor: Theme.colors.background,
    paddingHorizontal: Theme.spacing.xs,
    paddingVertical: 2,
    borderRadius: Theme.borderRadius.sm,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border,
    gap: Theme.spacing.sm,
  },
  resultText: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.primary,
    flex: 1,
  },
  resultStatus: {
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.medium,
  },
});
