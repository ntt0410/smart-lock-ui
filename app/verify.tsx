import React, { useState, useEffect } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { InputComponent, Spacer, Row, TextComponent, ButtonComponent } from '@/components';
import { styles } from '@/styles/globalStyles';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAlert } from '@/utils/alerts/AlertContext';
import { useAuthStore } from '../hooks/useAuthStore';
import { loginVerify, verifyDevice } from '@/services/deviceService';

const VerifyScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const maybeEmail = (params as any)?.email ?? '';
  const mode = (params as any)?.mode ?? 'login';
  const [email, setEmail] = useState<string>(maybeEmail as string);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const { setLogin } = useAuthStore();
  const { showAlert } = useAlert();

  useEffect(() => {
    if (maybeEmail) setEmail(maybeEmail as string);
  }, [maybeEmail]);

  const handleVerify = async () => {
    if (!email || !otp) {
      showAlert('Thiếu thông tin', 'Vui lòng nhập email và mã OTP.', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = mode === 'register'
        ? await verifyDevice({ email, otp })
        : await loginVerify({ email, otp });

      const user = (res as any)?.data?.user ?? (res as any)?.data;
      const userId = user?.id ?? user?._id;

      if (!userId) throw new Error('Không nhận được userId từ server');

      await setLogin(email, null, userId, null);
      router.replace('/tabs/home');
    } catch (error: any) {
      const msg =
        error?.response?.data?.message ??
        error.message ??
        'Mã OTP không đúng hoặc đã hết hạn.';
      console.error('Verify failed', msg);
      showAlert('Xác thực thất bại', msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#0D47A1', '#42A5F5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.formLogin}>
            <Spacer height={40} />
            <Row justify="center">
              <TextComponent text="Xác thực OTP" size={28} weight="bold" />
            </Row>
            <Spacer height={20} />
            <Row justify="center">
              <TextComponent text="Nhập email và mã OTP bạn nhận được." size={12} color="gray" />
            </Row>
            <Spacer height={40} />

            <InputComponent label="Địa chỉ email" value={email} onChangeText={setEmail} keyboardType="email-address" />
            <Spacer height={20} />
            <InputComponent label="Mã OTP (6 chữ số)" value={otp} onChangeText={setOtp} keyboardType="numeric" />
            <Spacer height={20} />

            <ButtonComponent title="Xác thực" onPress={handleVerify} loading={loading} />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default VerifyScreen;
