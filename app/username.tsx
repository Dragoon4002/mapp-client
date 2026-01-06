import { Theme } from '@/src/constants/theme';
import { useAuth } from '@/src/contexts/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState, useEffect, useCallback } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function UsernameScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();
  const { createAccount, checkUsernameExists } = useAuth();

  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  // Debounced username availability check
  useEffect(() => {
    if (!username.trim() || username.length < 3) {
      setIsAvailable(null);
      setError('');
      return;
    }

    // Validate username format
    const usernameRegex = /^[a-zA-Z0-9_]+$/;
    if (!usernameRegex.test(username)) {
      setIsAvailable(false);
      setError('Username can only contain letters, numbers, and underscores');
      return;
    }

    const checkAvailability = async () => {
      setIsChecking(true);
      try {
        const exists = await checkUsernameExists(username);
        setIsAvailable(!exists);
        if (exists) {
          setError('Username is already taken');
        } else {
          setError('');
        }
      } catch (err) {
        console.error('Error checking username:', err);
      } finally {
        setIsChecking(false);
      }
    };

    // Debounce the check
    const timer = setTimeout(checkAvailability, 500);
    return () => clearTimeout(timer);
  }, [username, checkUsernameExists]);

  const handleCreateAccount = async () => {
    if (!username.trim() || username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }

    if (!isAvailable) {
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await createAccount(email!, username.trim());
      // Redirect to home on success
      router.replace('/(tabs)');
    } catch (err: any) {
      console.error('Account creation error:', err);
      setError(err.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled =
    !username.trim() ||
    username.length < 3 ||
    isAvailable === false ||
    isChecking ||
    isLoading;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="person-add" size={40} color={Theme.colors.accent.blue} />
          </View>
          <Text style={styles.title}>Choose a Username</Text>
          <Text style={styles.subtitle}>
            This will be your unique identity on Mantle
          </Text>
        </View>

        {/* Email Display */}
        <View style={styles.emailSection}>
          <Text style={styles.emailLabel}>Email</Text>
          <View style={styles.emailDisplay}>
            <Ionicons
              name="mail"
              size={18}
              color={Theme.colors.accent.blue}
            />
            <Text style={styles.emailText}>{email}</Text>
          </View>
        </View>

        {/* Username Input */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Username</Text>
          <View
            style={[
              styles.inputContainer,
              error ? styles.inputError : null,
              isAvailable === true ? styles.inputSuccess : null,
            ]}
          >
            <Text style={styles.atSymbol}>@</Text>
            <TextInput
              style={styles.input}
              placeholder="your_username"
              placeholderTextColor={Theme.colors.text.tertiary}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              editable={!isLoading}
              maxLength={20}
            />
            {/* Status indicator */}
            {isChecking && (
              <ActivityIndicator size="small" color={Theme.colors.text.secondary} />
            )}
            {!isChecking && isAvailable === true && (
              <Ionicons name="checkmark-circle" size={22} color={Theme.colors.accent.green} />
            )}
            {!isChecking && isAvailable === false && (
              <Ionicons name="close-circle" size={22} color={Theme.colors.accent.red} />
            )}
          </View>

          {/* Error/Success message */}
          {error ? (
            <View style={styles.messageRow}>
              <Ionicons name="warning" size={14} color={Theme.colors.accent.red} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : isAvailable === true ? (
            <View style={styles.messageRow}>
              <Ionicons name="checkmark" size={14} color={Theme.colors.accent.green} />
              <Text style={styles.successText}>Username is available!</Text>
            </View>
          ) : username.length > 0 && username.length < 3 ? (
            <View style={styles.messageRow}>
              <Ionicons name="information-circle" size={14} color={Theme.colors.text.tertiary} />
              <Text style={styles.hintText}>Username must be at least 3 characters</Text>
            </View>
          ) : null}
        </View>

        {/* Requirements */}
        <View style={styles.requirements}>
          <Text style={styles.requirementsTitle}>Username requirements:</Text>
          <View style={styles.requirementItem}>
            <Ionicons
              name={username.length >= 3 ? 'checkmark-circle' : 'ellipse-outline'}
              size={16}
              color={username.length >= 3 ? Theme.colors.accent.green : Theme.colors.text.tertiary}
            />
            <Text
              style={[
                styles.requirementText,
                username.length >= 3 && styles.requirementMet,
              ]}
            >
              At least 3 characters
            </Text>
          </View>
          <View style={styles.requirementItem}>
            <Ionicons
              name={/^[a-zA-Z0-9_]*$/.test(username) && username.length > 0 ? 'checkmark-circle' : 'ellipse-outline'}
              size={16}
              color={/^[a-zA-Z0-9_]*$/.test(username) && username.length > 0 ? Theme.colors.accent.green : Theme.colors.text.tertiary}
            />
            <Text
              style={[
                styles.requirementText,
                /^[a-zA-Z0-9_]*$/.test(username) && username.length > 0 && styles.requirementMet,
              ]}
            >
              Letters, numbers, and underscores only
            </Text>
          </View>
        </View>

        {/* Create Account Button */}
        <TouchableOpacity
          style={[styles.createButton, isButtonDisabled && styles.createButtonDisabled]}
          onPress={handleCreateAccount}
          disabled={isButtonDisabled}
        >
          {isLoading ? (
            <ActivityIndicator color={Theme.colors.text.primary} />
          ) : (
            <>
              <Text style={styles.createButtonText}>Create Account</Text>
              <Ionicons name="arrow-forward" size={20} color={Theme.colors.text.primary} />
            </>
          )}
        </TouchableOpacity>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          disabled={isLoading}
        >
          <Ionicons name="arrow-back" size={18} color={Theme.colors.text.secondary} />
          <Text style={styles.backButtonText}>Use a different email</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    flex: 1,
    padding: Theme.spacing.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: Theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
  },
  emailSection: {
    marginBottom: Theme.spacing.lg,
  },
  emailLabel: {
    fontSize: 12,
    color: Theme.colors.text.tertiary,
    marginBottom: Theme.spacing.xs,
  },
  emailDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    backgroundColor: Theme.colors.surface,
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
  },
  emailText: {
    fontSize: 14,
    color: Theme.colors.text.primary,
  },
  inputSection: {
    marginBottom: Theme.spacing.md,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 2,
    borderColor: Theme.colors.border.default,
    paddingHorizontal: Theme.spacing.md,
  },
  inputError: {
    borderColor: Theme.colors.accent.red,
  },
  inputSuccess: {
    borderColor: Theme.colors.accent.green,
  },
  atSymbol: {
    fontSize: 18,
    color: Theme.colors.text.secondary,
    marginRight: 4,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: Theme.colors.text.primary,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
    marginTop: Theme.spacing.xs,
    marginLeft: Theme.spacing.sm,
  },
  errorText: {
    fontSize: 12,
    color: Theme.colors.accent.red,
  },
  successText: {
    fontSize: 12,
    color: Theme.colors.accent.green,
  },
  hintText: {
    fontSize: 12,
    color: Theme.colors.text.tertiary,
  },
  requirements: {
    backgroundColor: Theme.colors.surface,
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.lg,
  },
  requirementsTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.sm,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    marginVertical: 2,
  },
  requirementText: {
    fontSize: 13,
    color: Theme.colors.text.tertiary,
  },
  requirementMet: {
    color: Theme.colors.text.primary,
  },
  createButton: {
    backgroundColor: Theme.colors.accent.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Theme.spacing.sm,
    paddingVertical: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.md,
  },
  createButtonDisabled: {
    opacity: 0.5,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Theme.spacing.xs,
    paddingVertical: Theme.spacing.sm,
  },
  backButtonText: {
    fontSize: 14,
    color: Theme.colors.text.secondary,
  },
});
