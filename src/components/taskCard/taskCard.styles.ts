import { StyleSheet } from 'react-native';
import { Task } from '@/types';

export const createStyles = (colors: any, task: Task) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 14,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: colors.onSurface + '08',
      shadowColor: colors.onSurface,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 6,
      elevation: 2,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.onSurface,
      textDecorationLine: task.completed ? 'line-through' : 'none',
      opacity: task.completed ? 0.6 : 1,
      flex: 1,
      marginRight: 12,
    },
    description: {
      fontSize: 14,
      color: colors.onSurface + '75',
      marginTop: 4,
      textDecorationLine: task.completed ? 'line-through' : 'none',
      opacity: task.completed ? 0.6 : 1,
    },
    meta: {
      marginTop: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    dateContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.onSurface + '05',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
    },
    timeIcon: {
      marginRight: 4,
    },
    date: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.onSurface + '80',
    },
    status: {
      fontSize: 11,
      fontWeight: '700',
      textTransform: 'uppercase',
      color: task.completed ? colors.secondary : colors.primary,
      backgroundColor: (task.completed ? colors.secondary : colors.primary) + '15',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
      letterSpacing: 0.5,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 8,
      borderWidth: 2,
      borderColor: task.completed ? colors.secondary : colors.primary,
      backgroundColor: task.completed ? colors.secondary : 'transparent',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
