import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useTheme } from '@/theme';
import { LoadingIndicatorProps } from './loadingIndicator.props';
import { createStyles } from './loadingIndicator.styles';

export const LoadingIndicator = ({ size = 'large' }: LoadingIndicatorProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={colors.primary} />
    </View>
  );
};
