import React, { useState } from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { InputComponent, Spacer, Row, TextComponent, ButtonComponent } from '@/components';
import { useAlert } from '@/utils/alerts/AlertContext';
import { loginDevice } from '@/services/deviceService';
import { styles } from '@/styles/globalStyles';
import { useRouter } from 'expo-router';

const LoginScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { showAlert } = useAlert();

  const handleLogin = async () => {
    if (!email) {
      showAlert('Thiếu thông tin', 'Vui lòng nhập email để đăng nhập.', 'error');
      return;
    }

    setLoading(true);
    try {
      await loginDevice({ email });
      showAlert('Mã OTP đã được gửi', 'Vui lòng kiểm tra email.', 'success', () => {
        router.push({ pathname: '/verify', params: { email, mode: 'login' } } as any);
      });
    } catch (error: any) {
      const msg = error.response?.data?.message ?? error.message ?? 'Lỗi đăng nhập.';
      console.error('Login failed', msg);
      showAlert('Đăng nhập thất bại', msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#0D47A1', '#42A5F5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.formLogin}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
              <Spacer height={40} />
              <Row justify="center">
                <TextComponent text="Chào mừng" size={32} weight="bold" />
              </Row>
              <Spacer height={20} />
              <Row justify="center">
                <TextComponent text="Đăng nhập để sử dụng tính năng" size={12} color="gray" />
              </Row>
              <Spacer height={40} />

              <InputComponent
                label="Địa chỉ email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />
              <Spacer height={20} />

              <ButtonComponent title="Đăng nhập" onPress={handleLogin} loading={loading} />
            </ScrollView>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default LoginScreen;
