/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect } from 'react';
import { Alert, TouchableOpacity, ActivityIndicator, View } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { Spacer, TextComponent, Row, DeviceList, Container } from '@/components';
import { AntDesign } from '@expo/vector-icons';
import { useAuthStore } from '@/hooks/useAuthStore';
import { useDeviceStore } from '@/hooks/useDeviceStore';

const HomeScreen = () => {
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const ownerEmail = useAuthStore((s) => s.ownerEmail);
  const { devices, loading, fetchDevices, refreshFlag, setRefresh } = useDeviceStore();

  useEffect(() => {
    if (isFocused && ownerEmail) {
      fetchDevices(ownerEmail);
      setRefresh(false);
    }
  }, [isFocused, refreshFlag]);

  return (
    <Container style={{ padding: 16 }}>
      <Spacer height={60} />

      <Row
        justify="space-between"
        align="center"
        style={{
          borderBottomColor: '#ccc',
          borderBottomWidth: 2,
          paddingBottom: 20,
        }}
      >
        <Row>
          <TextComponent text="Xin chào " size={16} weight="bold" />
          <TextComponent
            text={` ${ownerEmail ?? 'Người dùng'}`}
            size={12}
            weight="bold"
            color="gray"
          />
        </Row>
        <TouchableOpacity
          onPress={() => (navigation as any).navigate('Detail')}
          accessibilityLabel="settings-button"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <AntDesign name="arrow-right" size={24} color="black" />
        </TouchableOpacity>
      </Row>

      <Spacer height={20} />

      <TextComponent text="Danh sách các cửa" size={20} weight="bold" />

      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" />
          <TextComponent text="Đang xử lý..." />
        </View>
      ) : (
        <DeviceList userEmail={ownerEmail ?? undefined} />
      )}
    </Container>
  );
};

export default HomeScreen;
