import { StyleSheet } from 'react-native';

export const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flexGrow: 1,
      padding: 24,
      justifyContent: 'center',
    },
    headerContainer: {
      alignItems: 'center',
      marginBottom: 32,
    },
    logoContainer: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: colors.primary + '15',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
      borderWidth: 1.5,
      borderColor: colors.primary + '25',
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: colors.onBackground,
      marginBottom: 6,
      textAlign: 'center',
      letterSpacing: 0.5,
    },
    subtitle: {
      fontSize: 15,
      color: colors.onBackground + '70',
      textAlign: 'center',
      paddingHorizontal: 16,
      lineHeight: 20,
    },
    formContainer: {
      width: '100%',
      backgroundColor: colors.onBackground + '02',
      borderRadius: 24,
      padding: 20,
      borderWidth: 1.5,
      borderColor: colors.onBackground + '06',
    },
    inputContainer: {
      marginBottom: 16,
    },
    inputLabel: {
      fontSize: 13,
      fontWeight: '700',
      marginBottom: 6,
      marginLeft: 4,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderRadius: 14,
      paddingHorizontal: 14,
      height: 52,
    },
    inputIcon: {
      marginRight: 10,
    },
    inputField: {
      flex: 1,
      height: '100%',
      fontSize: 15,
      paddingVertical: 0,
    },
    eyeIcon: {
      padding: 4,
    },
    errorText: {
      fontSize: 12,
      marginTop: 4,
      marginLeft: 4,
      fontWeight: '600',
    },
    submitButton: {
      marginTop: 8,
      height: 52,
      borderRadius: 14,
      justifyContent: 'center',
      alignItems: 'center',
    },
    submitButtonText: {
      color: colors.onPrimary,
      fontSize: 16,
      fontWeight: '700',
    },
    footer: {
      marginTop: 28,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    footerText: {
      fontSize: 14,
      color: colors.onBackground + '70',
    },
    link: {
      fontSize: 14,
      color: colors.primary,
      fontWeight: '800',
      marginLeft: 4,
    },
  });
