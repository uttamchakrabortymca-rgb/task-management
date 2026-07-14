import notifee, {AndroidImportance, TriggerType, TimestampTrigger} from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import {Task} from '@/types';

export const setupNotifications = async (): Promise<boolean> => {
  try {
    // Request local notification permissions
    const notifeeSettings = await notifee.requestPermission();
    
    // Request FCM permissions (iOS)
    const messagingStatus = await messaging().requestPermission();
    const fcmEnabled = 
      messagingStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      messagingStatus === messaging.AuthorizationStatus.PROVISIONAL;
    
    // Create notification channels
    await notifee.createChannel({
      id: 'tasks',
      name: 'Task Notifications',
      importance: AndroidImportance.HIGH,
      sound: 'default',
    });

    return notifeeSettings.authorizationStatus >= 1 && fcmEnabled;
  } catch (error) {
    console.error('Notification setup failed:', error);
    return false;
  }
};

export const getFCMToken = async (): Promise<string | null> => {
  try {
    const token = await messaging().getToken();
    console.log('FCM Token:', token);
    return token;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    return null;
  }
};

export const onFCMTokenRefresh = (callback: (token: string) => void) => {
  return messaging().onTokenRefresh((token: string) => {
    console.log('FCM Token refreshed:', token);
    callback(token);
  });
};


export const onFCMMessage = (callback: (message: any) => void) => {
  return messaging().onMessage(async (remoteMessage: any) => {
    console.log('FCM message received:', remoteMessage);
    
    // Display notification using notifee
    await notifee.displayNotification({
      title: remoteMessage.notification?.title,
      body: remoteMessage.notification?.body,
      android: {
        channelId: 'tasks',
        importance: AndroidImportance.HIGH,
        pressAction: {id: 'default'},
      },
    });
    
    callback(remoteMessage);
  });
};

export const notify = async (title: string, message: string) => {
  await notifee.displayNotification({
    title,
    body: message,
    android: {
      channelId: 'tasks',
      importance: AndroidImportance.HIGH,
      pressAction: {id: 'default'},
    },
  });
};

export const scheduleNotification = async (
  id: string,
  title: string,
  message: string,
  timestamp: number,
) => {
  await notifee.createTriggerNotification(
    {
      id,
      title,
      body: message,
      android: {
        channelId: 'tasks',
        importance: AndroidImportance.HIGH,
        pressAction: {id: 'default'},
      },
    },
    {
      type: TriggerType.TIMESTAMP,
      timestamp,
    } as TimestampTrigger,
  );
};

export const cancelNotification = async (id: string) => {
  await notifee.cancelNotification(id);
};

export const notifyTaskDue = async (task: Task) => {
  if (!task.dueDate || task.completed) return;

  const id = `task-${task.id}`;

  // Cancel existing reminder
  await cancelNotification(id);

  // Notifee rejects timestamps in the past.
  // If the due date is today or already past, schedule for end-of-day (23:59:59).
  const dueDate = new Date(task.dueDate);
  const endOfDay = new Date(
    dueDate.getFullYear(),
    dueDate.getMonth(),
    dueDate.getDate(),
    23,
    59,
    59,
    0,
  );
  const scheduledTimestamp = endOfDay.getTime() > Date.now()
    ? endOfDay.getTime()
    : null;

  // Skip scheduling if the time has completely passed (e.g., same day but 23:59 already gone)
  if (!scheduledTimestamp) return;

  // Schedule new reminder
  await scheduleNotification(
    id,
    'Task Due!',
    task.title,
    scheduledTimestamp,
  );
};

export const notifyTaskCompleted = async (taskTitle: string) => {
  await notify('Task Completed!', taskTitle);
};


export const notifyTaskCreated = async (taskTitle: string) => {
  await notify('Task Created', taskTitle);
};

export const cancelTaskReminder = async (taskId: string) => {
  await cancelNotification(`task-${taskId}`);
};

export const cancelAllTaskReminders = async () => {
  const notifications = await notifee.getDisplayedNotifications();
  const taskNotifications = notifications.filter(n => n.id?.startsWith('task-'));
  
  await Promise.all(
    taskNotifications.map(n => notifee.cancelNotification(n.id!))
  );
};


export const testNotification = async () => {
  await notify('Test Notification', 'Notifications are working!');
};


export const scheduleTaskReminder = notifyTaskDue;
export const requestNotificationPermissions = setupNotifications;
export const sendTestNotification = testNotification;
