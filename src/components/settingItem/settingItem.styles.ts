import { StyleSheet } from 'react-native';

export const createStyles = (colors: any) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 14,
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    iconContainer: {
      width: 36,
      height: 36,
      borderRadius: 10,
      backgroundColor: colors.primary + '10',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.onSurface,
    },
    value: {
      fontSize: 15,
      color: colors.onSurface + '50',
      fontWeight: '600',
    },
    divider: {
      height: 1,
      backgroundColor: colors.onSurface + '08',
      marginLeft: 60,
    },
  });
