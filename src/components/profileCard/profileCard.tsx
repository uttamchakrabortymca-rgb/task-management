import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/theme';
import { ProfileCardProps } from './profileCard.props';
import { createStyles } from './profileCard.styles';

export const ProfileCard = ({ avatarText, userName, userEmail }: ProfileCardProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.card}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>{avatarText}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.userName}>{userName}</Text>
        <Text style={styles.userEmail}>{userEmail}</Text>
      </View>
    </View>
  );
};
