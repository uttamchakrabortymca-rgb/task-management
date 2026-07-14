import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@/theme';
import { PrimaryButton, SecondaryButton } from '@/components';
import { strings as Strings } from '@/theme';
import { ConfirmModalProps } from './confirmModal.props';
import { createStyles } from './confirmModal.styles';

export const ConfirmModal = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = Strings.confirm,
  cancelText = Strings.cancel,
}: ConfirmModalProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableOpacity style={styles.overlay} activeOpacity={1}>
        <View style={styles.modal}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttons}>
            <View style={styles.button}>
              <SecondaryButton title={cancelText} onPress={onCancel} />
            </View>
            <View style={styles.button}>
              <PrimaryButton title={confirmText} onPress={onConfirm} />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};
