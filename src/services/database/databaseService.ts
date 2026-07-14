import {open} from '@op-engineering/op-sqlite';
import {Task, SyncOperation} from '@/types';
import {createTask, createSyncOperation} from '@/utils';

const DB_NAME = 'taskmanager.db';

let db: ReturnType<typeof open> | null = null;

const toTask = (row: any): Task => {
  return createTask({
    id: String(row.id),
    userId: String(row.userId),
    title: String(row.title),
    description: row.description ? String(row.description) : undefined,
    dueDate: row.dueDate ? Number(row.dueDate) : undefined,
    completed: row.completed === 1,
    createdAt: Number(row.createdAt),
    updatedAt: Number(row.updatedAt),
    synced: row.synced === 1,
    syncPending: row.syncPending === 1,
  });
};

const toSyncOperation = (row: any): SyncOperation => {
  return createSyncOperation({
    id: String(row.id),
    type: String(row.type) as 'create' | 'update' | 'delete',
    entityType: 'task', // Always 'task' in this app
    entityId: String(row.entityId),
    data: row.data ? JSON.parse(String(row.data)) : undefined,
    timestamp: Number(row.timestamp),
    retries: Number(row.retries),
  });
};


export const initDatabase = async () => {
  if (db) return db;

  db = open({name: DB_NAME});

  await db.execute(
    `CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY NOT NULL,
      userId TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      dueDate INTEGER,
      completed INTEGER DEFAULT 0,
      createdAt INTEGER NOT NULL,
      updatedAt INTEGER NOT NULL,
      synced INTEGER DEFAULT 0,
      syncPending INTEGER DEFAULT 0
    );`,
  );

  await db.execute(
    `CREATE TABLE IF NOT EXISTS sync_operations (
      id TEXT PRIMARY KEY NOT NULL,
      type TEXT NOT NULL,
      entityType TEXT NOT NULL,
      entityId TEXT NOT NULL,
      data TEXT,
      timestamp INTEGER NOT NULL,
      retries INTEGER DEFAULT 0
    );`,
  );

  return db;
};

export const closeDatabase = async () => {
  if (!db) return;
  db.close();
  db = null;
};


export const insertTask = async (task: Task) => {
  const database = await initDatabase();
  await database.execute(
    `INSERT OR REPLACE INTO tasks 
     (id, userId, title, description, dueDate, completed, createdAt, updatedAt, synced, syncPending)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      task.id,
      task.userId,
      task.title,
      task.description,
      task.dueDate || null,
      task.completed ? 1 : 0,
      task.createdAt,
      task.updatedAt,
      task.synced ? 1 : 0,
      task.syncPending ? 1 : 0,
    ],
  );
};

export const updateTask = async (task: Task) => {
  const database = await initDatabase();
  await database.execute(
    `UPDATE tasks 
     SET title = ?, description = ?, dueDate = ?, completed = ?, updatedAt = ?, synced = ?, syncPending = ?
     WHERE id = ?;`,
    [
      task.title,
      task.description,
      task.dueDate || null,
      task.completed ? 1 : 0,
      task.updatedAt,
      task.synced ? 1 : 0,
      task.syncPending ? 1 : 0,
      task.id,
    ],
  );
};

export const deleteTask = async (taskId: string) => {
  const database = await initDatabase();
  await database.execute(`DELETE FROM tasks WHERE id = ?;`, [taskId]);
};

export const getTask = async (taskId: string): Promise<Task | null> => {
  const database = await initDatabase();
  const result = await database.execute(`SELECT * FROM tasks WHERE id = ?;`, [taskId]);

  if (!result.rows?.length) return null;

  return toTask(result.rows[0]);
};

export const getAllTasks = async (userId: string): Promise<Task[]> => {
  const database = await initDatabase();
  const result = await database.execute(
    `SELECT * FROM tasks WHERE userId = ? ORDER BY createdAt DESC;`,
    [userId],
  );

  return (result.rows || []).map(toTask);
};

export const getUnsyncedTasks = async (userId: string): Promise<Task[]> => {
  const database = await initDatabase();
  const result = await database.execute(
    `SELECT * FROM tasks WHERE userId = ? AND (synced = 0 OR syncPending = 1);`,
    [userId],
  );

  return (result.rows || []).map(toTask);
};


export const insertSyncOperation = async (operation: SyncOperation) => {
  const database = await initDatabase();
  await database.execute(
    `INSERT OR REPLACE INTO sync_operations 
     (id, type, entityType, entityId, data, timestamp, retries)
     VALUES (?, ?, ?, ?, ?, ?, ?);`,
    [
      operation.id,
      operation.type,
      operation.entityType,
      operation.entityId,
      JSON.stringify(operation.data),
      operation.timestamp,
      operation.retries,
    ],
  );
};

export const deleteSyncOperation = async (operationId: string) => {
  const database = await initDatabase();
  await database.execute(`DELETE FROM sync_operations WHERE id = ?;`, [operationId]);
};

export const getAllSyncOperations = async (): Promise<SyncOperation[]> => {
  const database = await initDatabase();
  const result = await database.execute(
    `SELECT * FROM sync_operations ORDER BY timestamp ASC;`,
  );

  return (result.rows || []).map(toSyncOperation);
};


export const clearAllData = async () => {
  const database = await initDatabase();
  await database.execute(`DELETE FROM tasks;`);
  await database.execute(`DELETE FROM sync_operations;`);
};
