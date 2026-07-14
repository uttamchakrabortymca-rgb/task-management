import { StyleSheet } from 'react-native';

export const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    label: {
      fontSize: 13,
      fontWeight: '700',
      marginBottom: 6,
      marginLeft: 4,
    },
    wrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderRadius: 14,
      paddingHorizontal: 14,
      height: 52,
    },
    icon: {
      marginRight: 10,
    },
    field: {
      flex: 1,
      height: '100%',
      fontSize: 15,
      paddingVertical: 0,
    },
    eyeButton: {
      padding: 4,
    },
    error: {
      fontSize: 12,
      marginTop: 4,
      marginLeft: 4,
      fontWeight: '600',
    },
  });
