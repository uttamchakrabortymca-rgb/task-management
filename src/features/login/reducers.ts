import {createReducer, createAction, PayloadAction} from '@reduxjs/toolkit';
import {User} from '@/types';
import {checkAuth, loginUser, logoutUser} from './thunk';
import {registerUser, clearSignupError} from '@/features/signup/thunk';

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
  isAuthenticated: false,
};

export const clearError = createAction('auth/clearError');

export default createReducer(initialState, builder =>
  builder
    // Clear Error
    .addCase(clearError, state => {
      state.error = null;
    })
    .addCase(clearSignupError, state => {
      state.error = null;
    })
    // Check Auth
    .addCase(checkAuth.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(checkAuth.fulfilled, (state, action: PayloadAction<User | null>) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    })
    .addCase(checkAuth.rejected, (state, {error, payload}) => {
      state.loading = false;
      state.error = (payload as string) ?? error.message ?? 'Failed to check auth';
    })
    // Login
    .addCase(loginUser.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    })
    .addCase(loginUser.rejected, (state, {error, payload}) => {
      state.loading = false;
      state.error = (payload as string) ?? error.message ?? 'Login failed';
    })
    // Register
    .addCase(registerUser.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(registerUser.fulfilled, (state, action: PayloadAction<User>) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    })
    .addCase(registerUser.rejected, (state, {error, payload}) => {
      state.loading = false;
      state.error = (payload as string) ?? error.message ?? 'Registration failed';
    })
    // Logout
    .addCase(logoutUser.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(logoutUser.fulfilled, state => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    })
    .addCase(logoutUser.rejected, (state, {error, payload}) => {
      state.loading = false;
      state.error = (payload as string) ?? error.message ?? 'Logout failed';
    }),
);
