import { StyleSheet } from 'react-native';

export const createStyles = (colors: any, completed: boolean) =>
  StyleSheet.create({
    actionsSection: {
      gap: 12,
    },
    toggleButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: completed ? colors.secondary : colors.primary,
      borderRadius: 16,
      paddingVertical: 15,
      shadowColor: completed ? colors.secondary : colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.28,
      shadowRadius: 8,
      elevation: 4,
    },
    toggleButtonText: {
      color: completed ? colors.onSecondary : colors.onPrimary,
      fontSize: 16,
      fontWeight: '800',
      marginLeft: 8,
      letterSpacing: 0.3,
    },
    secondaryActionsRow: {
      flexDirection: 'row',
      gap: 12,
    },
    editButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      borderRadius: 16,
      paddingVertical: 14,
      borderWidth: 1.5,
      borderColor: colors.primary + '30',
    },
    editButtonText: {
      color: colors.primary,
      fontSize: 15,
      fontWeight: '700',
      marginLeft: 6,
    },
    deleteButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.error + '10',
      borderRadius: 16,
      paddingVertical: 14,
      borderWidth: 1.5,
      borderColor: colors.error + '25',
    },
    deleteButtonText: {
      color: colors.error,
      fontSize: 15,
      fontWeight: '700',
      marginLeft: 6,
    },
  });
