import React, { useState, useEffect } from 'react';
import { View, Alert, TouchableOpacity, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store';
import { logoutUser } from '@/features/login/thunk';
import { clearError } from '@/features/login/reducers';
import { clearTasks } from '@/features/home/thunk';
import { ConfirmModal, ProfileCard, SettingItem } from '@/components';
import { strings as Strings } from '@/theme';
import { createStyles } from './settings.styles';

export const SettingsScreen = () => {
  const { colors, theme, toggleTheme } = useTheme();
  const styles = createStyles(colors);
  const dispatch = useAppDispatch();
  const { user, error } = useAppSelector(state => state.auth);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser());
      await dispatch(clearTasks());
    } catch (err) {
      // Error handled in useEffect
    }
  };

  const userInitial = user?.email ? user.email[0].toUpperCase() : 'P';
  const userName = user?.email ? user.email.split('@')[0] : 'Productive';

  return (
    <View style={styles.container}>
      {/* ─── Profile ─── */}
      {user && (
        <ProfileCard
          avatarText={userInitial}
          userName={userName}
          userEmail={user.email ?? ''}
        />
      )}

      {/* ─── Appearance ─── */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.settingsCard}>
          <SettingItem
            label="Dark Mode"
            iconName={theme === 'dark' ? 'moon' : 'sunny-outline'}
            iconColor={colors.primary}
            switchValue={theme === 'dark'}
            onSwitchValueChange={toggleTheme}
            switchTrackColorFalse={colors.onBackground + '30'}
            switchTrackColorTrue={colors.primary}
            switchThumbColor={colors.onPrimary}
          />
        </View>
      </View>

      {/* ─── About ─── */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.settingsCard}>
          <SettingItem
            label="App Version"
            iconName="information-circle-outline"
            iconColor={colors.secondaryVariant}
            iconBgColor={colors.secondary + '15'}
            value="1.0.0"
          />
        </View>
      </View>

      {/* ─── Logout ─── */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => setLogoutModalVisible(true)}
        activeOpacity={0.8}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <Text style={styles.logoutButtonText}>{Strings.logout}</Text>
      </TouchableOpacity>

      <ConfirmModal
        visible={logoutModalVisible}
        title={Strings.logout}
        message="Are you sure you want to log out?"
        confirmText={Strings.logout}
        onConfirm={handleLogout}
        onCancel={() => setLogoutModalVisible(false)}
      />
    </View>
  );
};
