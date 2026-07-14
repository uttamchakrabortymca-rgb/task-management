export interface ColorScheme {
  // Primary colors
  primary: string;
  primaryVariant: string;
  onPrimary: string;

  // Secondary colors
  secondary: string;
  secondaryVariant: string;
  onSecondary: string;

  // Background and surface
  background: string;
  surface: string;
  onBackground: string;
  onSurface: string;

  // Error colors
  error: string;
  onError: string;
}

export const lightColors: ColorScheme = {
  primary: '#6200EE',
  primaryVariant: '#3700B3',
  onPrimary: '#FFFFFF',

  secondary: '#03DAC6',
  secondaryVariant: '#018786',
  onSecondary: '#000000',

  background: '#FFFFFF',
  surface: '#FFFFFF',
  onBackground: '#000000',
  onSurface: '#000000',

  error: '#B00020',
  onError: '#FFFFFF',
};

export const darkColors: ColorScheme = {
  primary: '#BB86FC',
  primaryVariant: '#3700B3',
  onPrimary: '#000000',

  secondary: '#03DAC6',
  secondaryVariant: '#03DAC6',
  onSecondary: '#000000',

  background: '#121212',
  surface: '#121212',
  onBackground: '#FFFFFF',
  onSurface: '#FFFFFF',

  error: '#CF6679',
  onError: '#000000',
};

export const colors = {
  light: lightColors,
  dark: darkColors,
};
