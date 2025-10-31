export interface LoginRequest {
  email: string;
}

export interface VerifyRequest {
  email: string;
  otp: string;
}

export interface LoginResponse {
  _id: string;
  email: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  isLoggedIn: boolean | null;
  isInitialized: boolean;
  ownerEmail: string | null;
  userId: string | null;
  deviceId: string | null;
  token: string | null;
  setLogin: (
    ownerEmail: string | null,
    token?: string | null,
    userId?: string | null,
    deviceId?: string | null
  ) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

export interface PersistedAuthState {
  isLoggedIn: boolean | null;
  ownerEmail: string | null;
  userId: string | null;
  deviceId: string | null;
  token: string | null;
}
