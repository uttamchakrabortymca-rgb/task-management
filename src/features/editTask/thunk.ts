import {createAsyncThunk} from '@reduxjs/toolkit';
import {Task} from '@/types';
import {getTaskRepository} from '@/utils/taskHelpers';
import {scheduleTaskReminder, cancelTaskReminder} from '@/services/notifications';
import {syncTasks} from '@/features/home/thunk';
import type {RootState} from '@/store';

export const editTask = createAsyncThunk(
  'tasks/editTask',
  async (task: Task, {rejectWithValue, getState, dispatch}) => {
    const taskRepository = getTaskRepository(getState() as RootState);
    if (!taskRepository) {
      return rejectWithValue('Task repository not initialized');
    }
    try {
      const updatedTask = await taskRepository.updateTask(task);
      await cancelTaskReminder(task.id);
      if (updatedTask.dueDate) {
        await scheduleTaskReminder(updatedTask);
      }
      dispatch(syncTasks());
      return updatedTask;
    } catch (error) {
      return rejectWithValue('Failed to update task');
    }
  },
);
