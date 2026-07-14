import { StyleSheet } from 'react-native';

export const createStyles = (colors: any) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: 20,
      padding: 16,
      marginBottom: 24,
      borderWidth: 1,
      borderColor: colors.onSurface + '08',
      shadowColor: colors.onSurface,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 2,
    },
    avatarContainer: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: colors.primary + '15',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
      borderWidth: 1.5,
      borderColor: colors.primary + '25',
    },
    avatarText: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.primary,
    },
    infoContainer: {
      flex: 1,
    },
    userName: {
      fontSize: 18,
      fontWeight: '800',
      color: colors.onSurface,
      textTransform: 'capitalize',
    },
    userEmail: {
      fontSize: 14,
      color: colors.onSurface + '60',
      marginTop: 2,
      fontWeight: '500',
    },
  });
