import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useTheme } from '@/theme';
import { SecondaryButtonProps } from './secondaryButton.props';
import { createStyles } from './secondaryButton.styles';

export const SecondaryButton = ({
  title,
  onPress,
  disabled = false,
}: SecondaryButtonProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};
