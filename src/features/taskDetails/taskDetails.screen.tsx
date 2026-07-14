import React from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store';
import { removeTask, toggleTaskComplete } from '@/features/taskDetails/thunk';
import { clearTaskError } from '@/features/home/thunk';
import { TaskActions } from '@/components';
import { strings as Strings } from '@/theme';
import { AppNavigationProp } from '@/navigation/types';
import { AppStackParamList } from '@/types';
import { formatDate, route } from '@/utils';
import { createStyles } from './taskDetails.styles';

type TaskDetailsRouteProp = RouteProp<AppStackParamList, 'TaskDetails'>;

export const TaskDetailsScreen = () => {
  const navigation = useNavigation<AppNavigationProp>();
  const { params } = useRoute<TaskDetailsRouteProp>();
  const { taskId } = params;
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const task = useAppSelector(state =>
    state.tasks.tasks.find(t => t.id === taskId),
  );
  const { error } = useAppSelector(state => state.tasks);

  const styles = createStyles(colors, task?.completed ?? false);

  React.useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      dispatch(clearTaskError());
    }
  }, [error, dispatch]);

  if (!task) {
    return (
      <View style={styles.errorPage}>
        <Ionicons name="alert-circle-outline" size={56} color={colors.error} />
        <Text style={styles.errorPageText}>Task not found</Text>
      </View>
    );
  }

  const handleDelete = async () => {
    try {
      await dispatch(removeTask(taskId));
      navigation.goBack();
    } catch {
      // Error handled in useEffect
    }
  };

  const isOverdue = !!(
    !task.completed &&
    task.dueDate &&
    task.dueDate < Date.now()
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Status Banner */}
      <View style={styles.statusBanner}>
        <View style={styles.statusIconContainer}>
          <Ionicons
            name={task.completed ? 'checkmark-done-circle' : 'time-outline'}
            size={26}
            color={task.completed ? colors.secondary : colors.primary}
          />
        </View>
        <View style={styles.statusTextContainer}>
          <Text style={styles.statusLabel}>Current Status</Text>
          <Text style={styles.statusValue}>
            {task.completed ? Strings.completed : Strings.incomplete}
          </Text>
        </View>
      </View>

      {/* Title */}
      <View style={styles.titleSection}>
        <Text style={styles.titleLabel}>Task Title</Text>
        <Text style={styles.title}>{task.title}</Text>
      </View>

      {/* Description */}
      <View style={styles.descriptionCard}>
        <Text style={styles.descriptionLabel}>Description</Text>
        {task.description ? (
          <Text style={styles.description}>{task.description}</Text>
        ) : (
          <Text style={styles.noDescription}>No description provided.</Text>
        )}
      </View>

      {/* Metadata Grid */}
      <View style={styles.metaGrid}>
        <View style={styles.metaCard}>
          <View style={styles.metaIconContainer}>
            <Ionicons name="calendar-outline" size={16} color={colors.primary} />
          </View>
          <Text style={styles.metaLabel}>Created</Text>
          <Text style={styles.metaValue}>{formatDate(task.createdAt)}</Text>
        </View>

        {task.dueDate ? (
          <View
            style={[
              styles.metaCard,
              isOverdue && {
                backgroundColor: colors.error + '08',
                borderColor: colors.error + '20',
              },
            ]}
          >
            <View
              style={[
                styles.metaIconContainer,
                isOverdue && { backgroundColor: colors.error + '15' },
              ]}
            >
              <Ionicons
                name={isOverdue ? 'warning-outline' : 'time-outline'}
                size={16}
                color={isOverdue ? colors.error : colors.primary}
              />
            </View>
            <Text
              style={[
                styles.metaLabel,
                isOverdue && { color: colors.error + '90' },
              ]}
            >
              {isOverdue ? 'Overdue' : 'Due Date'}
            </Text>
            <Text
              style={[
                styles.metaValue,
                isOverdue && { color: colors.error },
              ]}
            >
              {formatDate(task.dueDate)}
            </Text>
          </View>
        ) : (
          <View style={styles.metaCard}>
            <View style={styles.metaIconContainer}>
              <Ionicons name="calendar-clear-outline" size={16} color={colors.primary} />
            </View>
            <Text style={styles.metaLabel}>Due Date</Text>
            <Text style={[styles.metaValue, { opacity: 0.4 }]}>Not set</Text>
          </View>
        )}
      </View>

      {/* Actions */}
      <TaskActions
        completed={task.completed}
        onToggleComplete={() => dispatch(toggleTaskComplete(taskId))}
        onEdit={() => navigation.navigate(route.editTask, { taskId })}
        onDelete={handleDelete}
      />
    </ScrollView>
  );
};
