import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Alert,
  Text,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import NetInfo from '@react-native-community/netinfo';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchTasks, syncTasks } from '@/features/home/thunk';
import { toggleTaskComplete } from '@/features/taskDetails/thunk';
import { setConnectivity } from '@/store/networkReducers';
import { TaskCard, LoadingIndicator, EmptyState } from '@/components';
import { strings as Strings } from '@/theme';
import { AppNavigationProp } from '@/navigation/types';
import { route } from '@/utils/routes';
import {
  requestNotificationPermissions,
  sendTestNotification,
} from '@/services/notifications';
import { createStyles } from './home.styles';
import { clearTaskError } from './thunk';

export const HomeScreen = () => {
  const navigation = useNavigation<AppNavigationProp>();
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const dispatch = useAppDispatch();

  const user = useAppSelector(state => state.auth.user);
  const { tasks, loading, error, syncing } = useAppSelector(state => state.tasks);
  const isOnline = useAppSelector(state => state.network.isOnline);

  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [showBanner, setShowBanner] = useState(!isOnline);

  // Track previous online state to detect reconnection
  const prevOnlineRef = useRef(isOnline);

  // Animated value for the offline banner
  const bannerAnim = useRef(new Animated.Value(isOnline ? 0 : 1)).current;

  // Subscribe to real-time network changes
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const online = state.isConnected === true;
      dispatch(setConnectivity(online));
    });

    // Fetch current state immediately on mount
    NetInfo.fetch().then(state => {
      const online = state.isConnected === true;
      dispatch(setConnectivity(online));
    });

    return unsubscribe;
  }, [dispatch]);

  // Animate banner in/out when connectivity changes; auto-sync on reconnect
  useEffect(() => {
    if (!isOnline) {
      setShowBanner(true);
    }

    Animated.timing(bannerAnim, {
      toValue: isOnline ? 0 : 1,
      duration: 350,
      useNativeDriver: false,
    }).start(() => {
      if (isOnline) {
        setShowBanner(false);
      }
    });

    // Came back online → sync
    if (isOnline && prevOnlineRef.current === false) {
      dispatch(syncTasks());
    }

    prevOnlineRef.current = isOnline;
  }, [isOnline, bannerAnim, dispatch]);

  // Initial data load + notification permissions
  useEffect(() => {
    if (user) {
      dispatch(fetchTasks());
      requestNotificationPermissions();
    }
  }, [dispatch, user]);

  // Refresh tasks each time the screen comes into focus
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (user) dispatch(fetchTasks());
    });
    return unsubscribe;
  }, [navigation, dispatch, user]);

  // Error alert
  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      dispatch(clearTaskError());
    }
  }, [error, dispatch]);

  const userName = user?.email ? user.email.split('@')[0] : 'there';
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getFormattedDate = () => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    };
    return new Date().toLocaleDateString('en-US', options);
  };

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === 'pending') return !task.completed;
    if (activeFilter === 'completed') return task.completed;
    return true;
  });

  // Interpolate banner height so it slides in/out smoothly
  const bannerHeight = bannerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 34],
  });
  const bannerOpacity = bannerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });
  const bannerPadding = bannerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 7],
  });

  if (loading && tasks.length === 0) {
    return <LoadingIndicator />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* ─── Offline / Syncing Banner ─── */}
      {syncing ? (
        <View style={styles.syncingBanner}>
          <ActivityIndicator size="small" color="#fff" />
          <Text style={styles.syncingText}>Syncing…</Text>
        </View>
      ) : (
        showBanner && (
          <Animated.View
            style={[
              styles.offlineBanner,
              {
                height: bannerHeight,
                opacity: bannerOpacity,
                paddingVertical: bannerPadding,
                overflow: 'hidden',
              },
            ]}
          >
            <View style={styles.offlineDot} />
            <Text style={styles.offlineText}>You're Offline</Text>
          </Animated.View>
        )
      )}

      {/* ─── Header ─── */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="checkbox-outline" size={24} color={colors.primary} />
          <Text style={styles.headerTitle}>Workspace</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              if (isOnline) {
                dispatch(syncTasks());
              }
              sendTestNotification();
            }}
            disabled={syncing || !isOnline}
          >
            <Ionicons
              name="sync-outline"
              size={20}
              color={isOnline ? colors.primary : colors.onBackground + '40'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate(route.settings)}
          >
            <Ionicons name="settings-outline" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ─── Welcome ─── */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>Hi, {userName}!</Text>
        <Text style={styles.dateText}>{getFormattedDate()}</Text>
      </View>

      {/* ─── Progress Card ─── */}
      {totalTasks > 0 && (
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Task Progress</Text>
            <Text style={styles.progressCount}>{completionRate}% Complete</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBarFill, { width: `${completionRate}%` }]} />
          </View>
        </View>
      )}

      {/* ─── Filter Tabs ─── */}
      <View style={styles.filterContainer}>
        {(
          [
            { key: 'all', label: 'All', count: totalTasks },
            { key: 'pending', label: 'Pending', count: pendingTasks },
            { key: 'completed', label: 'Completed', count: completedTasks },
          ] as const
        ).map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.filterTab, activeFilter === tab.key && styles.activeFilterTab]}
            onPress={() => setActiveFilter(tab.key)}
          >
            <Text
              style={[
                styles.filterTabText,
                activeFilter === tab.key && styles.activeFilterTabText,
              ]}
            >
              {tab.label}
            </Text>
            <View
              style={[
                styles.filterBadge,
                activeFilter === tab.key && styles.activeFilterBadge,
              ]}
            >
              <Text
                style={[
                  styles.filterBadgeText,
                  activeFilter === tab.key && styles.activeFilterBadgeText,
                ]}
              >
                {tab.count}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* ─── Task List ─── */}
      {filteredTasks.length === 0 ? (
        <EmptyState message={Strings.noTasks} />
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={() =>
                navigation.navigate(route.taskDetails, { taskId: item.id })
              }
              onToggleComplete={() => dispatch(toggleTaskComplete(item.id))}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* ─── FAB ─── */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate(route.addTask)}
      >
        <Ionicons name="add" size={28} color={colors.onPrimary} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};
