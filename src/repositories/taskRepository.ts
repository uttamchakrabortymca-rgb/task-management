import NetInfo from '@react-native-community/netinfo';
import * as db from '@/services/database';
import * as firebase from '@/services/firebase';
import * as notifications from '@/services/notifications';
import {Task, SyncOperation} from '@/types';
import {createTask, createSyncOperation} from '@/utils';

type SyncOperationType = 'create' | 'update' | 'delete';

export class TaskRepository {
  private userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }

  async createTask(taskData: Partial<Task>): Promise<Task> {
    const task = this.buildTask(taskData);
    
    await db.insertTask(task);
    await this.queueSync('create', task.id, task);
    await notifications.notifyTaskDue(task);
    
    return task;
  }

  async updateTask(task: Task): Promise<Task> {
    const updatedTask = this.buildTask(task);
    
    await db.updateTask(updatedTask);
    await this.queueSync('update', updatedTask.id, updatedTask);
    await notifications.notifyTaskDue(updatedTask);
    
    return updatedTask;
  }

  async deleteTask(taskId: string): Promise<void> {
    await db.deleteTask(taskId);
    await this.queueSync('delete', taskId, {id: taskId});
    await notifications.cancelTaskReminder(taskId);
  }

  async getTask(taskId: string): Promise<Task | null> {
    return db.getTask(taskId);
  }

  async getAllTasks(): Promise<Task[]> {
    return db.getAllTasks(this.userId);
  }

  async toggleTaskCompletion(taskId: string): Promise<Task | null> {
    const task = await this.getTask(taskId);
    if (!task) return null;
    
    return this.updateTask({...task, completed: !task.completed});
  }


  async sync(): Promise<void> {
    const online = await this.checkOnline();
    if (!online) {
      console.log('Device is offline, skipping sync');
      return;
    }

    await this.uploadPendingOperations();
    await this.downloadRemoteTasks();
  }


  private buildTask(taskData: Partial<Task>): Task {
    return createTask({
      ...taskData,
      userId: this.userId,
      updatedAt: Date.now(),
      synced: false,
      syncPending: true,
      ...(!taskData.createdAt && {createdAt: Date.now()}),
    });
  }

  private async checkOnline(): Promise<boolean> {
    const state = await NetInfo.fetch();
    return state.isConnected === true;
  }

  private async queueSync(
    type: SyncOperationType,
    entityId: string,
    data: any,
  ): Promise<void> {
    const operation = createSyncOperation({
      type,
      entityType: 'task',
      entityId,
      data,
      timestamp: Date.now(),
      retries: 0,
    });
    await db.insertSyncOperation(operation);
  }

  private async uploadPendingOperations(): Promise<void> {
    const operations = await db.getAllSyncOperations();

    for (const operation of operations) {
      try {
        await this.processSync(operation);
        await db.deleteSyncOperation(operation.id);
      } catch (error) {
        console.error('Sync operation failed:', error);
      }
    }
  }

  private async downloadRemoteTasks(): Promise<void> {
    const remoteTasks = await firebase.fetchTasksFromFirestore(this.userId);
    const localTasks = await db.getAllTasks(this.userId);
    const localTasksMap = new Map(localTasks.map(t => [t.id, t]));
    const localTaskIds = new Set(localTasks.map(t => t.id));

    const promises: Promise<void>[] = [];

    // Sync remote tasks to local
    for (const remoteTask of remoteTasks) {
      const syncedTask = createTask({
        ...remoteTask,
        synced: true,
        syncPending: false,
      });

      const exists = localTasksMap.has(remoteTask.id);
      if (exists) {
        const localTask = localTasksMap.get(remoteTask.id);
        // Only update if there are actual changes
        if (
          localTask &&
          (localTask.title !== remoteTask.title ||
            localTask.description !== remoteTask.description ||
            localTask.dueDate !== remoteTask.dueDate ||
            localTask.completed !== remoteTask.completed ||
            localTask.updatedAt < remoteTask.updatedAt ||
            !localTask.synced ||
            localTask.syncPending)
        ) {
          promises.push(db.updateTask(syncedTask));
        }
      } else {
        promises.push(db.insertTask(syncedTask));
      }
      
      localTaskIds.delete(remoteTask.id);
    }

    // Remove deleted tasks
    for (const deletedId of localTaskIds) {
      const localTask = localTasksMap.get(deletedId);
      // Only delete if it's already synced (not a pending local draft)
      if (localTask && !localTask.syncPending) {
        promises.push(db.deleteTask(deletedId));
      }
    }

    if (promises.length > 0) {
      await Promise.all(promises);
    }
  }

  private async processSync(operation: SyncOperation): Promise<void> {
    const {type, entityId, data} = operation;

    switch (type) {
      case 'create':
      case 'update':
        const syncMethod = type === 'create' 
          ? firebase.addTaskToFirestore 
          : firebase.updateTaskInFirestore;
        
        await syncMethod(data);
        await db.updateTask({
          ...data,
          synced: true,
          syncPending: false,
        });
        break;

      case 'delete':
        await firebase.deleteTaskFromFirestore(entityId);
        break;
    }
  }
}
