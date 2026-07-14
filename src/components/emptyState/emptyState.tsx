import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/theme';
import { EmptyStateProps } from './emptyState.props';
import { createStyles } from './emptyState.styles';

export const EmptyState = ({ message }: EmptyStateProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};
