import {createAction, createAsyncThunk} from '@reduxjs/toolkit';
import {getTaskRepository} from '@/utils/taskHelpers';
import {clearAllData} from '@/services/database';
import {cancelAllTaskReminders} from '@/services/notifications';
import type {RootState} from '@/store';

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (_, {rejectWithValue, getState}) => {
    const taskRepository = getTaskRepository(getState() as RootState);
    if (!taskRepository) {
      return rejectWithValue('Task repository not initialized');
    }
    try {
      const tasks = await taskRepository.getAllTasks();
      return tasks;
    } catch (error) {
      return rejectWithValue('Failed to fetch tasks');
    }
  },
);

export const syncTasks = createAsyncThunk(
  'tasks/syncTasks',
  async (_, {rejectWithValue, getState}) => {
    const taskRepository = getTaskRepository(getState() as RootState);
    if (!taskRepository) {
      return rejectWithValue('Task repository not initialized');
    }
    try {
      await taskRepository.sync();
      const tasks = await taskRepository.getAllTasks();
      return tasks;
    } catch (error) {
      return rejectWithValue('Failed to sync tasks');
    }
  },
);

export const clearTasks = createAsyncThunk(
  'tasks/clearTasks',
  async (_, {rejectWithValue}) => {
    try {
      await cancelAllTaskReminders();
      await clearAllData();
    } catch (error) {
      return rejectWithValue('Failed to clear tasks');
    }
  },
);

export const clearTaskError = createAction('tasks/clearTaskError');
