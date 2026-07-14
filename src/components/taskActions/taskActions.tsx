import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@/theme';
import { ConfirmModal } from '@/components/confirmModal';
import { strings as Strings } from '@/theme';
import { TaskActionsProps } from './taskActions.props';
import { createStyles } from './taskActions.styles';

export const TaskActions = ({
  completed,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskActionsProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors, completed);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  return (
    <View style={styles.actionsSection}>
      {/* Toggle Complete */}
      <TouchableOpacity
        style={styles.toggleButton}
        onPress={onToggleComplete}
        activeOpacity={0.8}
      >
        <Ionicons
          name={completed ? 'refresh-outline' : 'checkmark-circle-outline'}
          size={20}
          color={completed ? colors.onSecondary : colors.onPrimary}
        />
        <Text style={styles.toggleButtonText}>
          {completed ? 'Mark as Incomplete' : 'Mark as Complete'}
        </Text>
      </TouchableOpacity>

      {/* Edit & Delete Row */}
      <View style={styles.secondaryActionsRow}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={onEdit}
          activeOpacity={0.8}
        >
          <Ionicons name="create-outline" size={18} color={colors.primary} />
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => setDeleteModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="trash-outline" size={18} color={colors.error} />
          <Text style={styles.deleteButtonText}>{Strings.delete}</Text>
        </TouchableOpacity>
      </View>

      <ConfirmModal
        visible={deleteModalVisible}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmText={Strings.delete}
        onConfirm={() => {
          setDeleteModalVisible(false);
          onDelete();
        }}
        onCancel={() => setDeleteModalVisible(false)}
      />
    </View>
  );
};
