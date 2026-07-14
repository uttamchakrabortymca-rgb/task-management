import {createAsyncThunk, createAction} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {register} from '@/services/firebase';
import {User} from '@/types';

const AUTH_USER_KEY = '@auth_user';

export const clearSignupError = createAction('signup/clearError');

export const registerUser = createAsyncThunk(
  'auth/register',
  async (
    {email, password}: {email: string; password: string},
    {rejectWithValue},
  ) => {
    try {
      const user = await register(email, password);
      await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Registration failed');
    }
  },
);
