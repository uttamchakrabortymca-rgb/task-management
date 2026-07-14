import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store';
import { editTask } from '@/features/editTask/thunk';
import { strings as Strings } from '@/theme';
import { AppNavigationProp } from '@/navigation/types';
import { AppStackParamList } from '@/types';
import { createStyles } from './editTask.styles';
import { clearTaskError } from '../home/thunk';

type EditTaskRouteProp = RouteProp<AppStackParamList, 'EditTask'>;

export const EditTaskScreen = () => {
  const navigation = useNavigation<AppNavigationProp>();
  const route = useRoute<EditTaskRouteProp>();
  const { taskId } = route.params;
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const dispatch = useAppDispatch();

  const task = useAppSelector(state =>
    state.tasks.tasks.find(t => t.id === taskId),
  );
  const { loading, error } = useAppSelector(state => state.tasks);

  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [dueDate, setDueDate] = useState<Date | null>(
    task?.dueDate ? new Date(task.dueDate) : null,
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState<{ title?: string }>({});
  const [titleFocused, setTitleFocused] = useState(false);
  const [descFocused, setDescFocused] = useState(false);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      dispatch(clearTaskError());
    }
  }, [error, dispatch]);

  if (!task) {
    return (
      <View style={styles.errorPage}>
        <Ionicons name="alert-circle-outline" size={48} color={colors.error} />
        <Text style={[styles.errorPageText, { marginTop: 12 }]}>Task not found</Text>
      </View>
    );
  }

  const validate = () => {
    const newErrors: { title?: string } = {};
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async () => {
    if (!validate()) return;
    try {
      await dispatch(
        editTask({
          ...task,
          title: title.trim(),
          description: description.trim(),
          dueDate: dueDate ? dueDate.getTime() : undefined,
        }),
      );
      navigation.goBack();
    } catch (err) {
      // Error handled in useEffect
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Title Field */}
        <Text style={styles.sectionLabel}>Task Title</Text>
        <View style={styles.fieldWrapper}>
          <View
            style={[
              styles.inputContainer,
              titleFocused && styles.inputContainerFocused,
              errors.title && styles.inputContainerError,
            ]}
          >
            <Text style={styles.inputLabel}>Title</Text>
            <TextInput
              style={styles.input}
              placeholder="What needs to be done?"
              placeholderTextColor={colors.onSurface + '45'}
              value={title}
              onChangeText={text => {
                setTitle(text);
                if (errors.title) setErrors(prev => ({ ...prev, title: undefined }));
              }}
              onFocus={() => setTitleFocused(true)}
              onBlur={() => setTitleFocused(false)}
            />
          </View>
          {errors.title ? (
            <Text style={styles.errorText}>
              <Ionicons name="alert-circle-outline" size={12} /> {errors.title}
            </Text>
          ) : null}
        </View>

        {/* Description Field */}
        <Text style={styles.sectionLabel}>Description</Text>
        <View style={styles.fieldWrapper}>
          <View
            style={[
              styles.inputContainer,
              descFocused && styles.inputContainerFocused,
            ]}
          >
            <Text style={styles.inputLabel}>Details</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Add more details about this task..."
              placeholderTextColor={colors.onSurface + '45'}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
              onFocus={() => setDescFocused(true)}
              onBlur={() => setDescFocused(false)}
            />
          </View>
        </View>

        {/* Due Date Picker */}
        <Text style={styles.sectionLabel}>Due Date</Text>
        <TouchableOpacity
          style={[
            styles.datePickerButton,
            dueDate && styles.datePickerButtonActive,
          ]}
          onPress={() => setShowDatePicker(true)}
          activeOpacity={0.75}
        >
          <View style={styles.dateIconContainer}>
            <Ionicons name="calendar-outline" size={20} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.datePickerLabel}>Due Date</Text>
            {dueDate ? (
              <Text style={styles.datePickerValue}>
                {dueDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </Text>
            ) : (
              <Text style={styles.datePickerPlaceholder}>No date selected</Text>
            )}
          </View>
          {dueDate && (
            <TouchableOpacity
              style={styles.clearDateButton}
              onPress={e => {
                e.stopPropagation();
                setDueDate(null);
              }}
            >
              <Ionicons name="close" size={14} color={colors.error} />
            </TouchableOpacity>
          )}
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={dueDate || new Date()}
            mode="date"
            onChange={(_, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) setDueDate(selectedDate);
            }}
          />
        )}

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={onSubmit}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator size="small" color={colors.onPrimary} />
          ) : (
            <Ionicons name="save-outline" size={20} color={colors.onPrimary} />
          )}
          <Text style={styles.submitButtonText}>
            {loading ? 'Saving...' : Strings.save}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
