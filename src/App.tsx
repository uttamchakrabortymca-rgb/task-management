import React from 'react';
import {Provider} from 'react-redux';
import {ThemeProvider} from '@/theme';
import {RootNavigator} from '@/navigation/rootNavigator';
import {store} from '@/store';
import {StatusBar} from 'react-native';
import {useTheme} from '@/theme';

const AppContent = () => {
  const {theme, colors} = useTheme();
  return (
    <>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <RootNavigator />
    </>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
