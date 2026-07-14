import {createReducer, createAction, PayloadAction} from '@reduxjs/toolkit';

export interface NetworkState {
  isOnline: boolean;
}

const initialState: NetworkState = {
  isOnline: true, // Optimistic default; updated immediately by NetInfo on mount
};

export const setOnline = createAction('network/setOnline');
export const setOffline = createAction('network/setOffline');
export const setConnectivity = createAction<boolean>('network/setConnectivity');

export default createReducer(initialState, builder =>
  builder
    .addCase(setOnline, state => {
      state.isOnline = true;
    })
    .addCase(setOffline, state => {
      state.isOnline = false;
    })
    .addCase(setConnectivity, (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    }),
);
