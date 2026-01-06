import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useAuth } from '@/src/contexts/AuthContext';
import { useRouter } from 'expo-router';

interface LoginButtonProps {
  style?: any;
}

/**
 * Button component for authentication
 * Shows different states: Sign In or Signed In with username
 */
export function LoginButton({ style }: LoginButtonProps) {
  const { isAuthenticated, user, signOut } = useAuth();
  const router = useRouter();

  const handlePress = () => {
    if (isAuthenticated) {
      signOut();
    } else {
      router.push('/sign-in' as any);
    }
  };

  return (
    <View style={style}>
      <TouchableOpacity
        style={[styles.button, isAuthenticated && styles.connectedButton]}
        onPress={handlePress}
      >
        <Text style={styles.buttonText}>
          {isAuthenticated && user ? `@${user.username}` : 'Sign In'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0A84FF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 140,
  },
  connectedButton: {
    backgroundColor: '#34C759',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
