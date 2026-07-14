import {Task, User, SyncOperation} from '@/types';
import {generateId} from './helpers';

export const createTask = (data: Partial<Task>): Task => ({
  id: data.id || generateId(),
  userId: data.userId || '',
  title: data.title || '',
  description: data.description || '',
  dueDate: data.dueDate,
  completed: data.completed || false,
  createdAt: data.createdAt || Date.now(),
  updatedAt: data.updatedAt || Date.now(),
  synced: data.synced || false,
  syncPending: data.syncPending || false,
});

export const createUser = (data: Partial<User>): User => ({
  id: data.id || '',
  email: data.email || '',
});

export const createSyncOperation = (
  data: Partial<SyncOperation>,
): SyncOperation => ({
  id: data.id || generateId(),
  type: data.type || 'create',
  entityType: data.entityType || 'task',
  entityId: data.entityId || '',
  data: data.data,
  timestamp: data.timestamp || Date.now(),
  retries: data.retries || 0,
});
