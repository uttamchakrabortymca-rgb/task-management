import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LoginScreen} from '@/features/login';
import {RegisterScreen} from '@/features/signup';
import {AuthStackParamList} from '@/types';
import {route} from '@/utils/routes';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName={route.login}
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={route.login} component={LoginScreen} />
      <Stack.Screen name={route.register} component={RegisterScreen} />
    </Stack.Navigator>
  );
};
