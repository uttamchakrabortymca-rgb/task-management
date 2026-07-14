import { ReactNode } from 'react';

export interface SettingItemProps {
  label: string;
  iconName: string;
  iconColor?: string;
  iconBgColor?: string;
  value?: string;
  switchValue?: boolean;
  onSwitchValueChange?: (value: boolean) => void;
  switchTrackColorFalse?: string;
  switchTrackColorTrue?: string;
  switchThumbColor?: string;
  rightElement?: ReactNode;
  showDivider?: boolean;
}
