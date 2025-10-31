import { sendOtp, verifyOtp } from './authService';
import { LoginRequest, VerifyRequest } from '@/types/auth';
import api from './api';

export const loginDevice = (data: LoginRequest) => sendOtp(data);

export const loginVerify = (data: VerifyRequest) => verifyOtp(data);

export const getDevices = async (email: string) => {
  const res = await api.get(`/device/get`, { params: { email } });
  return res.data;
};

export const createDevice = async (email: string) => {
  const res = await api.post(`/device/create`, { email });
  return res.data;
};

export const verifyDevice = async (data: VerifyRequest) => {
  const res = await api.post(`/device/verify`, data);
  return res.data;
};

export const sendDeviceCommand = async (deviceId: string, command: string) => {
  const res = await api.post(`/device/command`, { deviceId, command });
  return res.data;
};

export const updateDeviceName = async (ownerEmail: string, newName: string) => {
  const res = await api.patch(`/device/rename/${ownerEmail}`, { name: newName });
  return res.data;
};

export const activateDevice = async (
  activationCode: string,
  name: string,
  ownerEmail: string,
  id?: string,
  lockState?: string
) => {
  const body: any = { activationCode, name, ownerEmail };
  if (id) body.id = id;
  if (lockState) body.lockState = lockState;
  const res = await api.post(`/device/activate`, body);
  return res.data;
};