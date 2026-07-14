import {signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut} from 'firebase/auth';
import {getFirebaseAuth} from './firebaseConfig';
import {createUser} from '@/utils';
import {User} from '@/types';

const auth = getFirebaseAuth();

export const login = async (email: string, password: string): Promise<User> => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return createUser({
    id: result.user.uid,
    email: result.user.email || '',
  });
};

export const register = async (email: string, password: string): Promise<User> => {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  return createUser({
    id: result.user.uid,
    email: result.user.email || '',
  });
};

export const logout = async (): Promise<void> => {
  await signOut(auth);
};

export const getCurrentUser = (): User | null => {
  const user = auth.currentUser;
  return user ? createUser({id: user.uid, email: user.email || ''}) : null;
};
