import {createAsyncThunk} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {login, getCurrentUser} from '@/services/firebase';
import {User} from '@/types';

const AUTH_USER_KEY = '@auth_user';

export const checkAuth = createAsyncThunk(
  'auth/checkAuth',
  async (_, {rejectWithValue}) => {
    try {
      const storedUser = await AsyncStorage.getItem(AUTH_USER_KEY);
      if (storedUser) {
        const user = JSON.parse(storedUser);
        return user;
      }
      const firebaseUser = getCurrentUser();
      if (firebaseUser) {
        await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(firebaseUser));
        return firebaseUser;
      }
      return null;
    } catch (error) {
      return rejectWithValue('Failed to check authentication');
    }
  },
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (
    {email, password}: {email: string; password: string},
    {rejectWithValue},
  ) => {
    try {
      const user = await login(email, password);
      await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Login failed');
    }
  },
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, {rejectWithValue}) => {
    try {
      const {logout} = await import('@/services/firebase');
      await logout();
      await AsyncStorage.removeItem(AUTH_USER_KEY);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Logout failed');
    }
  },
);
