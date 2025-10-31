import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthState, PersistedAuthState } from '@/types/auth';

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: null,
      isInitialized: false,
      ownerEmail: null,
      userId: null,
      deviceId: null,
      token: null,

      // ✅ Ghi thông tin user sau khi đăng nhập hoặc xác thực thành công
      setLogin: async (ownerEmail, token = null, userId = null, deviceId = null) => {
        set({
          isLoggedIn: true,
          isInitialized: true,
          ownerEmail,
          token,
          userId,
          deviceId,
        });

        try {
          const payload = {
            state: {
              isLoggedIn: true,
              ownerEmail,
              token,
              userId,
              deviceId,
            },
            version: 0,
          };
          await AsyncStorage.setItem('auth-storage', JSON.stringify(payload));
        } catch (err) {
          console.warn('Không thể lưu auth vào AsyncStorage:', err);
        }
      },
      
      logout: async () => {
        set({
          isLoggedIn: false,
          isInitialized: true,
          ownerEmail: null,
          userId: null,
          deviceId: null,
          token: null,
        });
        await AsyncStorage.removeItem('auth-storage');
      },

      // ✅ Load lại dữ liệu user khi mở app
      initialize: async () => {
        try {
          const json = await AsyncStorage.getItem('auth-storage');
          if (json) {
            const parsed = JSON.parse(json);
            const data = parsed?.state ?? parsed;

            set({
              isLoggedIn: data?.isLoggedIn ?? false,
              ownerEmail: data?.ownerEmail ?? null,
              userId: data?.userId ?? null,
              deviceId: data?.deviceId ?? null,
              token: data?.token ?? null,
              isInitialized: true,
            });
            return;
          }
        } catch (err) {
          console.warn('Lỗi khi khôi phục auth:', err);
        }

        set({ isInitialized: true, isLoggedIn: false });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state): PersistedAuthState => ({
        isLoggedIn: state.isLoggedIn,
        ownerEmail: state.ownerEmail,
        userId: state.userId,
        deviceId: state.deviceId,
        token: state.token,
      }),
    }
  )
);
