import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {HomeScreen} from '@/features/home';
import {TaskDetailsScreen} from '@/features/taskDetails';
import {AddTaskScreen} from '@/features/addTask';
import {EditTaskScreen} from '@/features/editTask';
import {SettingsScreen} from '@/features/settings';
import {AppStackParamList} from '@/types';
import {useTheme, strings as Strings} from '@/theme';
import {route} from '@/utils/routes';

const Stack = createNativeStackNavigator<AppStackParamList>();

export const AppStack: React.FC = () => {
  const {theme, colors} = useTheme();

  return (
    <Stack.Navigator
      initialRouteName={route.home}
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.onBackground,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        statusBarBackgroundColor: colors.background,
        statusBarStyle: theme === 'dark' ? 'light' : 'dark',
      }}
    >
      <Stack.Screen
        name={route.home}
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={route.taskDetails}
        component={TaskDetailsScreen}
        options={{title: Strings.taskDetails}}
      />
      <Stack.Screen
        name={route.addTask}
        component={AddTaskScreen}
        options={{title: Strings.addTask}}
      />
      <Stack.Screen
        name={route.editTask}
        component={EditTaskScreen}
        options={{title: Strings.editTask}}
      />
      <Stack.Screen
        name={route.settings}
        component={SettingsScreen}
        options={{title: Strings.settings}}
      />
    </Stack.Navigator>
  );
};
