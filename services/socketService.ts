/* eslint-disable import/no-named-as-default */
import { useLogStore } from '@/hooks/useLogStore';
import io from 'socket.io-client';


const SOCKET_URL = 'http://192.168.1.4:3000';
const socket = io(SOCKET_URL);

socket.on('connect', () => {
  console.log('✅ Socket connected to server');
});

socket.on('log', (log : any) => {
  console.log('📩 New log received:', log);
  useLogStore.getState().addLog(log);
});

export default socket;
