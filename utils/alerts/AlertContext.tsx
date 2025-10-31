import React, { createContext, useContext, useState, ReactNode } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Modal from 'react-native-modal';

type AlertType = 'success' | 'error';

type AlertContextType = {
  showAlert: (title: string, message: string, type?: AlertType, onConfirm?: () => void) => void;
};

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) throw new Error('useAlert must be used within AlertProvider');
  return context;
};

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alert, setAlert] = useState<{
    show: boolean;
    title: string;
    message: string;
    type: AlertType;
    onConfirm?: () => void;
  }>({
    show: false,
    title: '',
    message: '',
    type: 'success',
    onConfirm: undefined,
  });

  const showAlert = (title: string, message: string, type: AlertType = 'success', onConfirm?: () => void) => {
    setAlert({ show: true, title, message, type, onConfirm });
  };

  const handleConfirm = () => {
    if (alert.onConfirm) alert.onConfirm();
    setAlert(prev => ({ ...prev, show: false }));
  };

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      <Modal
        isVisible={alert.show}
        onBackdropPress={handleConfirm}
        onBackButtonPress={handleConfirm}
        backdropOpacity={0.5}
        animationIn="zoomIn"
        animationOut="zoomOut"
      >
        <View style={styles.container}>
          <Text style={styles.title}>{alert.title}</Text>
          <Text style={styles.message}>{alert.message}</Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: alert.type === 'success' ? '#4CAF50' : '#E53935' }]}
            onPress={handleConfirm}
          >
            <Text style={styles.buttonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </AlertContext.Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  message: { fontSize: 16, marginBottom: 20, textAlign: 'center' },
  button: { paddingVertical: 10, paddingHorizontal: 25, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
