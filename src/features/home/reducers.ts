import {createReducer, PayloadAction} from '@reduxjs/toolkit';
import {Task} from '@/types';
import {fetchTasks, syncTasks, clearTasks, clearTaskError} from './thunk';
import {addTask} from '@/features/addTask/thunk';
import {editTask} from '@/features/editTask/thunk';
import {removeTask, toggleTaskComplete} from '@/features/taskDetails/thunk';

export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  syncing: boolean;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  syncing: false,
};

export default createReducer(initialState, builder =>
  builder
    // Clear Error
    .addCase(clearTaskError, state => {
      state.error = null;
    })
    // Fetch Tasks
    .addCase(fetchTasks.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
      state.loading = false;
      state.tasks = action.payload;
    })
    .addCase(fetchTasks.rejected, (state, {error, payload}) => {
      state.loading = false;
      state.error = (payload as string) ?? error.message ?? 'Failed to fetch tasks';
    })
    // Add Task
    .addCase(addTask.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(addTask.fulfilled, (state, action: PayloadAction<Task>) => {
      state.loading = false;
      state.tasks.unshift(action.payload);
    })
    .addCase(addTask.rejected, (state, {error, payload}) => {
      state.loading = false;
      state.error = (payload as string) ?? error.message ?? 'Failed to add task';
    })
    // Edit Task
    .addCase(editTask.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(editTask.fulfilled, (state, action: PayloadAction<Task>) => {
      state.loading = false;
      const index = state.tasks.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    })
    .addCase(editTask.rejected, (state, {error, payload}) => {
      state.loading = false;
      state.error = (payload as string) ?? error.message ?? 'Failed to edit task';
    })
    // Remove Task
    .addCase(removeTask.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(removeTask.fulfilled, (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    })
    .addCase(removeTask.rejected, (state, {error, payload}) => {
      state.loading = false;
      state.error = (payload as string) ?? error.message ?? 'Failed to delete task';
    })
    // Toggle Task Complete
    .addCase(toggleTaskComplete.pending, state => {
      state.error = null;
    })
    .addCase(toggleTaskComplete.fulfilled, (state, action: PayloadAction<Task | null>) => {
      const updatedTask = action.payload;
      if (updatedTask) {
        const index = state.tasks.findIndex(t => t.id === updatedTask.id);
        if (index !== -1) {
          state.tasks[index] = updatedTask;
        }
      }
    })
    .addCase(toggleTaskComplete.rejected, (state, {error, payload}) => {
      state.error = (payload as string) ?? error.message ?? 'Failed to toggle task';
    })
    // Sync Tasks
    .addCase(syncTasks.pending, state => {
      state.syncing = true;
      state.error = null;
    })
    .addCase(syncTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
      state.syncing = false;
      state.tasks = action.payload;
    })
    .addCase(syncTasks.rejected, (state, {error, payload}) => {
      state.syncing = false;
      state.error = (payload as string) ?? error.message ?? 'Failed to sync tasks';
    })
    // Clear Tasks
    .addCase(clearTasks.fulfilled, state => {
      state.tasks = [];
    }),
);
