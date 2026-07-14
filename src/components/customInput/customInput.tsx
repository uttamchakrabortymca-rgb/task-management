import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput as RNTextInput,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@/theme';
import { AuthInputProps } from './customInput.props';
import { createStyles } from './customInput.styles';

export const AuthInput = ({
  icon,
  label,
  error,
  secureTextEntry,
  ...props
}: AuthInputProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const labelColor = error
    ? colors.error
    : isFocused
    ? colors.primary
    : colors.onBackground + '80';

  const borderColor = error
    ? colors.error
    : isFocused
    ? colors.primary
    : colors.onBackground + '15';

  const bgColor = isFocused ? colors.background : colors.onBackground + '04';

  const iconColor = error
    ? colors.error
    : isFocused
    ? colors.primary
    : colors.onBackground + '45';

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      <View style={[styles.wrapper, { borderColor, backgroundColor: bgColor }]}>
        <Ionicons name={icon} size={20} color={iconColor} style={styles.icon} />
        <RNTextInput
          style={[styles.field, { color: colors.onBackground }]}
          placeholderTextColor={colors.onBackground + '50'}
          secureTextEntry={secureTextEntry && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setShowPassword(prev => !prev)}
            style={styles.eyeButton}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.onBackground + '45'}
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}
    </View>
  );
};
