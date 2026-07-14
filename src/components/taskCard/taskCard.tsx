import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@/theme';
import { formatDate } from '@/utils';
import { strings as Strings } from '@/theme';
import { TaskCardProps } from './taskCard.props';
import { createStyles } from './taskCard.styles';

export const TaskCard = ({
  task,
  onPress,
  onToggleComplete,
}: TaskCardProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors, task);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.row}>
        <Text style={styles.title} numberOfLines={1}>
          {task.title}
        </Text>
        <TouchableOpacity onPress={onToggleComplete} style={styles.checkbox}>
          {task.completed && (
            <Ionicons name="checkmark-sharp" size={15} color={colors.onSecondary} />
          )}
        </TouchableOpacity>
      </View>
      {task.description ? (
        <Text style={styles.description} numberOfLines={2}>
          {task.description}
        </Text>
      ) : null}
      <View style={styles.meta}>
        {task.dueDate ? (
          <View style={styles.dateContainer}>
            <Ionicons
              name="time-outline"
              size={13}
              color={colors.onSurface + '70'}
              style={styles.timeIcon}
            />
            <Text style={styles.date}>{formatDate(task.dueDate)}</Text>
          </View>
        ) : <View />}
        <Text style={styles.status}>
          {task.completed ? Strings.completed : Strings.incomplete}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
