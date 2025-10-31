export interface Device {
  _id: string;
  deviceId: string;
  status: string;
  ownerEmail: string;
  owner?: string;
  name?: string;
  activationCode?: string;
  lastCommand?: string;
  lastSeen?: string;
  openTime?: string;
  closeTime?: string;
  mqttTopic?: string;
  lockState?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateDeviceRequest {
  userId: string;
}

export interface DeviceResponse {
  message: string;
  device: Device;
}
