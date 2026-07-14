import { Task } from '@/types';

export interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onToggleComplete: () => void;
}
