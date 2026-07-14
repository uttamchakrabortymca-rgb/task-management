export type {ThemeMode as ThemeType} from '@/theme';

export interface User {
  id: string;
  email: string;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  dueDate?: number; // timestamp
  completed: boolean;
  createdAt: number;
  updatedAt: number;
  synced: boolean;
  syncPending: boolean;
}

export interface SyncOperation {
  id: string;
  type: 'create' | 'update' | 'delete';
  entityType: 'task';
  entityId: string;
  data?: any;
  timestamp: number;
  retries: number;
}

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  App: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppStackParamList = {
  Home: undefined;
  TaskDetails: {taskId: string};
  AddTask: undefined;
  EditTask: {taskId: string};
  Settings: undefined;
};
