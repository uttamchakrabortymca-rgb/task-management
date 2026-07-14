import { StyleSheet } from 'react-native';

export const createStyles = (colors: any, disabled: boolean) =>
  StyleSheet.create({
    button: {
      backgroundColor: disabled ? colors.primary + '80' : colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      color: colors.onPrimary,
      fontSize: 16,
      fontWeight: '600',
    },
  });
