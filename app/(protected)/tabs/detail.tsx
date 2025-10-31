/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState, useCallback } from 'react';
import { View, ScrollView, TextInput, TouchableOpacity, Modal, FlatList } from 'react-native';
import { RouteProp, useIsFocused, useNavigation, useRoute } from '@react-navigation/native';
import { TextComponent, ButtonComponent, Spacer, Row, Container } from '@/components';
import { getDevices, updateDeviceName } from '@/services/deviceService';
import { Device } from '@/types/device';
import AntDesign from '@expo/vector-icons/AntDesign';
import { MaterialIcons } from '@expo/vector-icons';
import { timeAgo } from '@/utils/times/time';
import { useAuthStore } from '@/hooks/useAuthStore';
import { useDeviceStore } from '@/hooks/useDeviceStore';
import { styles } from '@/styles/globalStyles';

const DetailScreen = () => {
  const isFocused = useIsFocused();
  const { ownerEmail, userId } = useAuthStore();
  const navigation = useNavigation();
  const [devices, setDevices] = useState<Device[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [loading, setLoading] = useState(true);
  const [nameInput, setNameInput] = useState('');
  const [updatingName, setUpdatingName] = useState(false);
  const [editing, setEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { setRefresh } = useDeviceStore();

  const fetchDevices = useCallback(async () => {
    if (!ownerEmail) return;
    try {
      setLoading(true);
      const res = await getDevices(ownerEmail);
      setDevices(res.devices || []);
    } catch (err) {
      console.error('Lỗi khi lấy danh sách thiết bị:', err);
    } finally {
      setLoading(false);
    }
  }, [ownerEmail]);

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  const handleUpdateName = async () => {
    if (!selectedDevice) return;
    setUpdatingName(true);
    try {
      await updateDeviceName(selectedDevice.ownerEmail, nameInput);

      setDevices(prev =>
        prev.map(d =>
          d.ownerEmail === selectedDevice.ownerEmail ? { ...d, name: nameInput } : d
        )
      );

      setSelectedDevice(prev => (prev ? { ...prev, name: nameInput } : prev));
      setEditing(false);
    } catch (err) {
      console.error('Lỗi cập nhật tên thiết bị:', err);
    } finally {
      setUpdatingName(false);
    }
  };

  return (
    <Container style={{padding: 16}}>
      <Spacer height={50} />
      <Row justify='space-between'>
        <TouchableOpacity onPress={() => (navigation as any).navigate('Home')}>
          <Row>
            <AntDesign name="arrow-left" size={24} color="black" />
            <Spacer width={8} />
          </Row>
        </TouchableOpacity>
        <TextComponent text="Chi tiết" size={20} weight="bold" />
        <TouchableOpacity onPress={() => (navigation as any).navigate('History')}>
          <Row>
            <Spacer width={8} />
            <AntDesign name="arrow-right" size={24} color="black" />
          </Row>
        </TouchableOpacity>
      </Row>

      <Spacer height={20} />

      <TouchableOpacity
        style={styles.selectBar}
        onPress={() => setShowModal(true)}
      >
        <TextComponent size={16} weight="500" color='gray'>
          {selectedDevice ? selectedDevice.name : 'Chọn cửa'}
        </TextComponent>
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TextComponent size={18}>Chọn cửa</TextComponent>
            <FlatList
              data={devices}
              keyExtractor={item => item._id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.deviceItem}
                  onPress={() => {
                    setSelectedDevice(item);
                    setNameInput(item.name ?? '');
                    setShowModal(false);
                  }}
                >
                  <Row style={{ borderBottomWidth: 1, borderColor: 'black', padding: 10 }}>
                    <MaterialIcons name="door-sliding" size={30} color="black" />
                    <Spacer width={10} />
                    <TextComponent size={20} weight='bold'>{item.name}</TextComponent>
                  </Row>
                </TouchableOpacity>
              )}
            />
            <ButtonComponent
              title="Đóng"
              onPress={() => setShowModal(false)}
              variant="secondary"
            />
          </View>
        </View>
      </Modal>

      {selectedDevice && (
        <View style={{ flex: 1, marginTop: 16, borderWidth: 1, borderColor: 'black', borderRadius: 8, padding: 16 }}>
          <ScrollView>
            <Row>
              <TextComponent text="Tên: " size={18} />
              {editing ? (
                <TextInput
                  style={styles.input}
                  value={nameInput}
                  onChangeText={setNameInput}
                />
              ) : (
                <TextComponent text={selectedDevice.name} size={18} weight="bold" />
              )}
            </Row>

            <Spacer height={12} />
            <Row>
              <TextComponent text='Trạng thái: ' size={18} />
              <TextComponent text={`${selectedDevice.lockState === 'opened' ? 'Đang mở' : 'Đang đóng'}`} size={18} weight='bold' />
            </Row>
            <Spacer height={12} />

            <Row>
              <TextComponent text='Hoạt động gần đây: ' size={18} />
            </Row>
            <Spacer height={12} />
            <Row>
              <TextComponent text='- Mở vào lúc: ' size={18} />
              <TextComponent text={`${timeAgo(selectedDevice.openTime) ?? '-'}`} size={18} weight='bold' />
            </Row>
            <Spacer height={12} />
            <Row>
              <TextComponent text='- Đóng vào lúc: ' size={18} />
              <TextComponent text={`${timeAgo(selectedDevice.closeTime) ?? '-'}`} size={18} weight='bold' />
            </Row>
          </ScrollView>

          <View style={{ position: 'absolute', bottom: 16, right: 20 }}>
            {editing ? (
              <ButtonComponent
                title={updatingName ? 'Đang cập nhật...' : 'Cập nhật'}
                onPress={handleUpdateName}
                disabled={updatingName}
                variant="outline"
              />
            ) : (
              <ButtonComponent
                title="Chỉnh sửa"
                variant="outline"
                onPress={() => setEditing(true)}
              />
            )}
          </View>
        </View>
      )}
    </Container>
  );
};

export default DetailScreen;
