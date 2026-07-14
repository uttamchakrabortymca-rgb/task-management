import { TextInputProps } from 'react-native';

export interface AuthInputProps extends TextInputProps {
  icon: string;
  label: string;
  error?: string;
}
