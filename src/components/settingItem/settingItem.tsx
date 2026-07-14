import React from 'react';
import { View, Text, Switch } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@/theme';
import { SettingItemProps } from './settingItem.props';
import { createStyles } from './settingItem.styles';

export const SettingItem = ({
  label,
  iconName,
  iconColor,
  iconBgColor,
  value,
  switchValue,
  onSwitchValueChange,
  switchTrackColorFalse,
  switchTrackColorTrue,
  switchThumbColor,
  rightElement,
  showDivider = false,
}: SettingItemProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const resolvedIconColor = iconColor ?? colors.primary;
  const resolvedIconBg = iconBgColor ?? colors.primary + '10';

  return (
    <>
      <View style={styles.row}>
        <View style={styles.left}>
          <View style={[styles.iconContainer, { backgroundColor: resolvedIconBg }]}>
            <Ionicons name={iconName} size={20} color={resolvedIconColor} />
          </View>
          <Text style={styles.label}>{label}</Text>
        </View>

        {/* Switch */}
        {onSwitchValueChange !== undefined && (
          <Switch
            value={switchValue}
            onValueChange={onSwitchValueChange}
            trackColor={{
              false: switchTrackColorFalse ?? colors.onBackground + '30',
              true: switchTrackColorTrue ?? colors.primary,
            }}
            thumbColor={switchThumbColor ?? colors.onPrimary}
          />
        )}

        {/* Static value label */}
        {value !== undefined && (
          <Text style={styles.value}>{value}</Text>
        )}

        {/* Custom right element */}
        {rightElement}
      </View>
      {showDivider && <View style={styles.divider} />}
    </>
  );
};
