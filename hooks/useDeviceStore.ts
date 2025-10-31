import { create } from 'zustand'
import { getDevices } from '@/services/deviceService'
import { Device } from '@/types/device'

interface DeviceStore {
  devices: Device[]
  loading: boolean
  fetchDevices: (email: string) => Promise<void>
  refreshFlag: boolean
  setRefresh: (value: boolean) => void
}

export const useDeviceStore = create<DeviceStore>((set) => ({
  devices: [],
  loading: false,
  refreshFlag: false,

  fetchDevices: async (email: string) => {
    set({ loading: true })
    try {
      const data = await getDevices(email)
      set({ devices: data.devices || [], loading: false })
    } catch (error) {
      console.error('Error fetching devices:', error)
      set({ loading: false })
    }
  },

  setRefresh: (value) => set({ refreshFlag: value }),
}))
