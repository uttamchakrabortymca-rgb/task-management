import { StyleSheet } from 'react-native';

export const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 24,
    },
    text: {
      fontSize: 16,
      color: colors.onBackground + '60',
      textAlign: 'center',
    },
  });
