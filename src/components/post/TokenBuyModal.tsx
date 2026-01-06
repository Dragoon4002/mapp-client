import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '@/src/constants/theme';

interface TokenBuyModalProps {
  visible: boolean;
  onClose: () => void;
  tokenSymbol: string;
  tokenPrice: string;
  tokenChange?: string;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const TokenBuyModal: React.FC<TokenBuyModalProps> = ({
  visible,
  onClose,
  tokenSymbol,
  tokenPrice,
  tokenChange,
}) => {
  const [amount, setAmount] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  const presets = ['$10', '$50', '$100', '$500'];

  const handlePresetSelect = (preset: string) => {
    setSelectedPreset(preset);
    setAmount(preset.replace('$', ''));
  };

  const handleBuy = () => {
    // Handle buy action
    console.log(`Buying ${amount} worth of ${tokenSymbol}`);
    onClose();
  };

  const isPositiveChange = tokenChange && !tokenChange.startsWith('-');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.tokenInfo}>
              <View style={styles.tokenIcon}>
                <Text style={styles.tokenIconText}>{tokenSymbol[0]}</Text>
              </View>
              <View>
                <Text style={styles.tokenSymbol}>{tokenSymbol}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.tokenPrice}>{tokenPrice}</Text>
                  {tokenChange && (
                    <Text
                      style={[
                        styles.tokenChange,
                        isPositiveChange ? styles.positiveChange : styles.negativeChange,
                      ]}
                    >
                      {isPositiveChange ? '+' : ''}{tokenChange}
                    </Text>
                  )}
                </View>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={Theme.colors.text.primary} />
            </TouchableOpacity>
          </View>

          {/* Amount Input */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>Amount (USD)</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.currencyPrefix}>$</Text>
              <TextInput
                style={styles.input}
                value={amount}
                onChangeText={(text) => {
                  setAmount(text);
                  setSelectedPreset(null);
                }}
                placeholder="0.00"
                placeholderTextColor={Theme.colors.text.tertiary}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          {/* Preset Amounts */}
          <View style={styles.presets}>
            {presets.map((preset) => (
              <TouchableOpacity
                key={preset}
                style={[
                  styles.presetButton,
                  selectedPreset === preset && styles.presetButtonActive,
                ]}
                onPress={() => handlePresetSelect(preset)}
              >
                <Text
                  style={[
                    styles.presetText,
                    selectedPreset === preset && styles.presetTextActive,
                  ]}
                >
                  {preset}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Estimated Output */}
          <View style={styles.estimateSection}>
            <Text style={styles.estimateLabel}>You will receive (est.)</Text>
            <Text style={styles.estimateValue}>
              {amount ? (parseFloat(amount) / parseFloat(tokenPrice.replace('$', ''))).toFixed(4) : '0'} {tokenSymbol}
            </Text>
          </View>

          {/* Buy Button */}
          <TouchableOpacity
            style={[styles.buyButton, !amount && styles.buyButtonDisabled]}
            onPress={handleBuy}
            disabled={!amount}
          >
            <Text style={styles.buyButtonText}>Buy {tokenSymbol}</Text>
          </TouchableOpacity>

          {/* Disclaimer */}
          <Text style={styles.disclaimer}>
            Transaction fees may apply. Price shown is estimated and may vary.
          </Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: Theme.colors.surface,
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    padding: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Theme.spacing.lg,
  },
  tokenInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  tokenIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Theme.colors.accent.blue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tokenIconText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  tokenSymbol: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
  },
  tokenPrice: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.secondary,
  },
  tokenChange: {
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.medium,
  },
  positiveChange: {
    color: Theme.colors.accent.green,
  },
  negativeChange: {
    color: Theme.colors.accent.red,
  },
  closeButton: {
    padding: Theme.spacing.xs,
  },
  inputSection: {
    marginBottom: Theme.spacing.md,
  },
  label: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border.default,
    paddingHorizontal: Theme.spacing.md,
  },
  currencyPrefix: {
    fontSize: Theme.fontSize.xl,
    color: Theme.colors.text.secondary,
    marginRight: Theme.spacing.xs,
  },
  input: {
    flex: 1,
    fontSize: Theme.fontSize.xl,
    color: Theme.colors.text.primary,
    paddingVertical: Theme.spacing.md,
  },
  presets: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.lg,
  },
  presetButton: {
    flex: 1,
    paddingVertical: Theme.spacing.sm,
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border.default,
    alignItems: 'center',
  },
  presetButtonActive: {
    backgroundColor: Theme.colors.accent.blue,
    borderColor: Theme.colors.accent.blue,
  },
  presetText: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.secondary,
    fontWeight: Theme.fontWeight.medium,
  },
  presetTextActive: {
    color: Theme.colors.text.primary,
  },
  estimateSection: {
    backgroundColor: Theme.colors.background,
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.lg,
  },
  estimateLabel: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.xs,
  },
  estimateValue: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  buyButton: {
    backgroundColor: Theme.colors.accent.green,
    paddingVertical: Theme.spacing.md,
    borderRadius: Theme.borderRadius.lg,
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  buyButtonDisabled: {
    opacity: 0.5,
  },
  buyButtonText: {
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
  disclaimer: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.tertiary,
    textAlign: 'center',
  },
});
