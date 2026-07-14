import { StyleSheet } from 'react-native';

export const createStyles = (colors: any, completed: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 40,
    },
    // Status Hero Banner
    statusBanner: {
      borderRadius: 20,
      padding: 20,
      marginBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: (completed ? colors.secondary : colors.primary) + '10',
      borderWidth: 1.5,
      borderColor: (completed ? colors.secondary : colors.primary) + '20',
    },
    statusIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor: (completed ? colors.secondary : colors.primary) + '18',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 14,
    },
    statusTextContainer: {
      flex: 1,
    },
    statusLabel: {
      fontSize: 12,
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: 1,
      color: colors.onBackground + '55',
      marginBottom: 4,
    },
    statusValue: {
      fontSize: 17,
      fontWeight: '800',
      color: completed ? colors.secondary : colors.primary,
    },
    // Title & Description
    titleSection: {
      marginBottom: 20,
    },
    titleLabel: {
      fontSize: 12,
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: 1,
      color: colors.onBackground + '50',
      marginBottom: 6,
    },
    title: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.onBackground,
      lineHeight: 32,
      textDecorationLine: completed ? 'line-through' : 'none',
      opacity: completed ? 0.65 : 1,
    },
    descriptionCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: colors.onSurface + '08',
    },
    descriptionLabel: {
      fontSize: 12,
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: 1,
      color: colors.onBackground + '50',
      marginBottom: 8,
    },
    description: {
      fontSize: 15,
      color: colors.onBackground + '80',
      lineHeight: 24,
      fontWeight: '500',
    },
    noDescription: {
      fontSize: 15,
      color: colors.onBackground + '40',
      fontStyle: 'italic',
    },
    // Metadata grid
    metaGrid: {
      flexDirection: 'row',
      gap: 12,
      marginBottom: 24,
    },
    metaCard: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 14,
      borderWidth: 1,
      borderColor: colors.onSurface + '08',
    },
    metaIconContainer: {
      width: 32,
      height: 32,
      borderRadius: 8,
      backgroundColor: colors.primary + '10',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    metaLabel: {
      fontSize: 11,
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: 0.8,
      color: colors.onBackground + '50',
      marginBottom: 4,
    },
    metaValue: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.onBackground,
    },
    // Action section wrapper
    actionsSection: {
      gap: 12,
    },
    // Not found page
    errorPage: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      backgroundColor: colors.background,
    },
    errorPageText: {
      fontSize: 16,
      color: colors.error,
      textAlign: 'center',
      fontWeight: '600',
      marginTop: 12,
    },
  });
