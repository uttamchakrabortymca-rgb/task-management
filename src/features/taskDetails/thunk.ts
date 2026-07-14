import {createAsyncThunk} from '@reduxjs/toolkit';
import {getTaskRepository} from '@/utils/taskHelpers';
import {cancelTaskReminder} from '@/services/notifications';
import {syncTasks} from '@/features/home/thunk';
import type {RootState} from '@/store';

export const removeTask = createAsyncThunk(
  'tasks/removeTask',
  async (taskId: string, {rejectWithValue, getState, dispatch}) => {
    const taskRepository = getTaskRepository(getState() as RootState);
    if (!taskRepository) {
      return rejectWithValue('Task repository not initialized');
    }
    try {
      await cancelTaskReminder(taskId);
      await taskRepository.deleteTask(taskId);
      dispatch(syncTasks());
      return taskId;
    } catch (error) {
      return rejectWithValue('Failed to delete task');
    }
  },
);

export const toggleTaskComplete = createAsyncThunk(
  'tasks/toggleTaskComplete',
  async (taskId: string, {rejectWithValue, getState, dispatch}) => {
    const taskRepository = getTaskRepository(getState() as RootState);
    if (!taskRepository) {
      return rejectWithValue('Task repository not initialized');
    }
    try {
      const updatedTask = await taskRepository.toggleTaskCompletion(taskId);
      dispatch(syncTasks());
      return updatedTask;
    } catch (error) {
      return rejectWithValue('Failed to toggle task completion');
    }
  },
);
