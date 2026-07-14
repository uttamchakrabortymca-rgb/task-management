import type {ColorScheme} from './colors';
import type {AppStrings} from './strings';

export type ThemeMode = 'light' | 'dark';

export interface ThemeContextType {
  theme: ThemeMode;
  colors: ColorScheme;
  strings: AppStrings;
  toggleTheme: () => void;
}
