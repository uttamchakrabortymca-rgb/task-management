import {createAsyncThunk} from '@reduxjs/toolkit';
import {Task} from '@/types';
import {getTaskRepository} from '@/utils/taskHelpers';
import {scheduleTaskReminder} from '@/services/notifications';
import {syncTasks} from '@/features/home/thunk';
import type {RootState} from '@/store';

export const addTask = createAsyncThunk(
  'tasks/addTask',
  async (taskData: Partial<Task>, {rejectWithValue, getState, dispatch}) => {
    const taskRepository = getTaskRepository(getState() as RootState);
    if (!taskRepository) {
      return rejectWithValue('Task repository not initialized');
    }
    try {
      const task = await taskRepository.createTask(taskData);
      if (task.dueDate) {
        await scheduleTaskReminder(task);
      }
      dispatch(syncTasks());
      return task;
    } catch (error) {
      return rejectWithValue('Failed to add task');
    }
  },
);
