import { LoginRequest } from '@/types/auth';
import api from './api';

export const sendOtp = (data: LoginRequest) => {
  return api.post(`/user/send-otp`, data);
};

export const verifyOtp = (data: { email: string; otp: string }) => {
  return api.post(`/user/verify`, data);
};
