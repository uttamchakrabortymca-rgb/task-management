import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useTheme } from '@/theme';
import { PrimaryButtonProps } from './primaryButton.props';
import { createStyles } from './primaryButton.styles';

export const PrimaryButton = ({
  title,
  onPress,
  disabled = false,
  loading = false,
}: PrimaryButtonProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors, disabled);

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>{loading ? 'Loading...' : title}</Text>
    </TouchableOpacity>
  );
};
