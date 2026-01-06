import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '@/src/contexts/AuthContext';
import { ACTIVE_CHAIN } from '@/src/config/wagmi';

/**
 * Component to display user authentication information
 * Shows public key, email, username, and sign out button
 */
export function UserProfile() {
  const { isAuthenticated, user, signOut } = useAuth();

  if (!isAuthenticated || !user) {
    return null;
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Username</Text>
        <Text style={styles.value}>@{user.username}</Text>

        <Text style={[styles.label, styles.marginTop]}>Email</Text>
        <Text style={styles.value}>{user.email}</Text>

        <Text style={[styles.label, styles.marginTop]}>Public Key</Text>
        <Text style={styles.value}>{formatAddress(user.publicKey)}</Text>

        <Text style={[styles.label, styles.marginTop]}>Full Address</Text>
        <Text style={[styles.value, styles.smallText]}>{user.publicKey}</Text>

        <Text style={[styles.label, styles.marginTop]}>Network</Text>
        <Text style={styles.value}>{ACTIVE_CHAIN.name}</Text>

        <Text style={[styles.label, styles.marginTop]}>Status</Text>
        <Text style={[styles.value, styles.connectedText]}>Signed In</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 20,
    marginVertical: 10,
  },
  infoContainer: {
    marginBottom: 20,
  },
  label: {
    color: '#8E8E93',
    fontSize: 14,
    marginBottom: 4,
  },
  value: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  marginTop: {
    marginTop: 16,
  },
  logoutButton: {
    backgroundColor: '#FF453A',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  smallText: {
    fontSize: 12,
  },
  connectedText: {
    color: '#34C759',
  },
});
