import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './home';
import DetailScreen from './detail';
import HistoryScreen from './history';
import SettingsScreen from './settings';

const Tab = createBottomTabNavigator();

export default function TabLayout() {
  
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
          animation: 'shift'
        }}
      />
      <Tab.Screen
        name="Detail"
        component={DetailScreen}
        options={{
          title: 'Chi tiết',
          tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
          animation: 'shift'
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          title: 'Lịch sử',
          tabBarIcon: ({ color, size }) => <Ionicons name="time" size={size} color={color} />,
          animation: 'shift'
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Cài đặt',
          tabBarIcon: ({ color, size }) => <Ionicons name="settings" size={size} color={color} />,
          animation: 'shift'
        }}
      />
    </Tab.Navigator>
  );
}
