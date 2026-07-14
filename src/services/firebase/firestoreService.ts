import {collection, doc, getDocs, setDoc, updateDoc, deleteDoc, query, where, Timestamp} from 'firebase/firestore';
import {getFirebaseFirestore} from './firebaseConfig';
import {Task} from '@/types';

const db = getFirebaseFirestore();
const tasksCollection = collection(db, 'tasks');

// Convert Firestore Timestamps to milliseconds
const toTask = (docData: any): Task => ({
  ...docData,
  createdAt: docData.createdAt instanceof Timestamp ? docData.createdAt.toMillis() : docData.createdAt,
  updatedAt: docData.updatedAt instanceof Timestamp ? docData.updatedAt.toMillis() : docData.updatedAt,
});

export const fetchTasksFromFirestore = async (userId: string): Promise<Task[]> => {
  const q = query(tasksCollection, where('userId', '==', userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => toTask({id: doc.id, ...doc.data()}));
};

export const addTaskToFirestore = async (task: Task): Promise<void> => {
  await setDoc(doc(db, 'tasks', task.id), task);
};

export const updateTaskInFirestore = async (task: Task): Promise<void> => {
  await updateDoc(doc(db, 'tasks', task.id), task as any);
};

export const deleteTaskFromFirestore = async (taskId: string): Promise<void> => {
  await deleteDoc(doc(db, 'tasks', taskId));
};
