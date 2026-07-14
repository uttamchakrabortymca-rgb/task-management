import {createReducer, PayloadAction} from '@reduxjs/toolkit';
import {User} from '@/types';
import {registerUser, clearSignupError} from './thunk';

export interface SignupState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: SignupState = {
  user: null,
  loading: false,
  error: null,
  isAuthenticated: false,
};

export default createReducer(initialState, builder =>
  builder
    // Clear Error
    .addCase(clearSignupError, state => {
      state.error = null;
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
    }),
);
