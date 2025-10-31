import { create } from 'zustand';

export interface Log {
  deviceId?: string;
  status?: string;
  timestamp: string;
  type: 'status' | 'command' | 'vibration' | 'break';
  message?: string;
  command?: string;
}

interface LogStore {
  logs: Log[];
  addLog: (log: Log) => void;
  clearLogs: () => void;
}

export const useLogStore = create<LogStore>((set) => ({
  logs: [],
  addLog: (log) => set((state) => ({ logs: [log, ...state.logs] })), // thêm log mới lên đầu
  clearLogs: () => set({ logs: [] }),
}));
