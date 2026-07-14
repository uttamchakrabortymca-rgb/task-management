import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStack } from './authStack';
import { AppStack } from './appStack';
import { useAppDispatch, useAppSelector } from '@/store';
import { checkAuth } from '@/features/login/thunk';
import { fetchTasks } from '@/features/home/thunk';
import { LoadingIndicator } from '@/components';
import { initDatabase } from '@/services/database';
import { initFirebase } from '@/services/firebase';
import { route } from '@/utils/routes';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const dispatch = useAppDispatch();
  const { user, loading } = useAppSelector(state => state.auth);

  useEffect(() => {
    const initialize = async () => {
      initFirebase();
      await initDatabase();
      dispatch(checkAuth());
    };
    initialize();
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      dispatch(fetchTasks());
    }
  }, [user, dispatch]);

  if (loading) {
    return <LoadingIndicator />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name={route.app} component={AppStack} />
        ) : (
          <Stack.Screen name={route.auth} component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
