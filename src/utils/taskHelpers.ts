import { TaskRepository } from '@/repositories';
import type { RootState } from '@/store';

// Helper to get or create TaskRepository
export const getTaskRepository = (state: RootState): TaskRepository | null => {
  const userId = state.auth.user?.id;
  if (!userId) {
    return null;
  }
  return new TaskRepository(userId);
};
