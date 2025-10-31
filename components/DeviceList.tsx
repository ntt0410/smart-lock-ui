/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert, Modal, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { getDevices, activateDevice, sendDeviceCommand } from '@/services/deviceService';
import { Device } from '@/types/device';
import { ButtonComponent } from './ButtonComponent';
import { TextComponent } from './TextComponent';
import { Spacer } from './Spacer';
import { InputComponent } from './InputComponent';
import { Row } from './Row';
import { useAlert } from '@/utils/alerts/AlertContext';
import { MaterialIcons, FontAwesome, AntDesign  } from '@expo/vector-icons';
import { Col } from './Col';
import { styles } from '@/styles/globalStyles';

export default function DeviceList({ userEmail }: { userEmail?: string }) {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [nameError, setNameError] = useState('');
  const [codeError, setCodeError] = useState('');
  const [generalError, setGeneralError] = useState('');
  const { showAlert } = useAlert();
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [sendingCommand, setSendingCommand] = useState(false);
  const [controlModalVisible, setControlModalVisible] = useState(false);


  const fetchDevices = useCallback(async () => {
    if (!userEmail) {
      setDevices([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await getDevices(userEmail);
      setDevices(res.devices || res || []);
    } catch (error) {
      console.error('Lỗi khi lấy danh sách thiết bị:', error);
      Alert.alert('Lỗi', 'Không thể tải danh sách thiết bị.');
    } finally {
      setLoading(false);
    }
  }, [userEmail]);

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  const handleCancel = () => {
    setModalVisible(false);
    setNameError('');
    setCodeError('');
    setGeneralError('');
    };

  const openActivateModal = (device?: Device) => {
    handleCancel();
    setNameInput(device?.name ?? '');
    setCodeInput('');
    setModalVisible(true);
    };

    const handleSelectDevice = (device: Device) => {
        setSelectedDevice(device);
        setControlModalVisible(true);
        };

        const handleToggleLock = async () => {
        if (!selectedDevice) return;

        try {
            setSendingCommand(true);

            const command = selectedDevice.lockState === 'closed' ? 'open' : 'close';

            const res = await sendDeviceCommand(selectedDevice.deviceId, command);

            setDevices(prev =>
            prev.map(d =>
                d._id === selectedDevice._id ? { ...d, lockState: res.lockState } : d
            )
            );

            setSelectedDevice(prev => ({
              ...prev!,
              lockState: res.lockState,
              openTime: res.openTime,
              closeTime: res.closeTime,
            }));
        } catch (error: any) {
            showAlert('Lỗi', error.response?.data?.message || error.message, 'error');
        } finally {
            setSendingCommand(false);
        }
    };

    const getStatusText = (status: string | undefined) => {
      if (status === 'active') return 'Đang hoạt động';
      if (status === 'inactive') return 'Chưa kích hoạt';
      return status ?? '-';
    };

    const getLockStateText = (lockState: string | undefined) => {
      if (lockState === 'opened') return 'Đang mở';
      if (lockState === 'closed') return 'Đang đóng';
      return lockState ?? '-';
    };
    

  const handleActivate = async () => {
    setNameError('');
    setCodeError('');
    setGeneralError('');

    let hasError = false;
    if (!nameInput) {
        setNameError('Vui lòng nhập tên cửa');
        hasError = true;
    }
    if (!codeInput) {
        setCodeError('Vui lòng nhập mã kích hoạt');
        hasError = true;
    }
    if (hasError) return;

    try {
        await activateDevice(codeInput.trim(), nameInput.trim(), userEmail!);
        showAlert('Kích hoạt thành công', 'Thiết bị đã được thêm vào tài khoản của bạn.', 'success');
        setModalVisible(false);
        await fetchDevices();
        } catch (error: any) {

        if (error.response) {
            const status = error.response.status;
            const data = error.response.data;

            if (status === 404) {
            setCodeError('Mã kích hoạt không hợp lệ');
            } else if (status === 409) {
            setGeneralError('Thiết bị đã được kích hoạt');
            } else {
            setGeneralError(data?.message || 'Có lỗi xảy ra. Vui lòng thử lại sau.');
            }
        } else {
            setGeneralError('Không thể kết nối đến server.');
        }
        }
    };
    const handleCommand = async (command: 'open' | 'close') => {
        if (!selectedDevice) return;

        try {
            setSendingCommand(true);
            const res = await sendDeviceCommand(selectedDevice.deviceId, command);
            Alert.alert('Thành công', res.message);

            setDevices(prev => prev.map(d => d._id === selectedDevice._id ? { ...d, lockState: command === 'open' ? 'Mở' : 'Đóng' } : d));
        } catch (error: any) {
            showAlert('Lỗi', error.response?.data?.message || error.message, 'error');
        } finally {
            setSendingCommand(false);
        }
        };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text>Đang tải danh sách thiết bị...</Text>
      </View>
    );
  }

  if (!userEmail) {
    return (
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '600' }}>
          Vui lòng đăng nhập để xem thiết bị.
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>

      {devices.length === 0 ? (
        <View>
          <TextComponent text="Chưa có thiết bị nào được kích hoạt." size={16} weight='normal' />
          <Spacer height={10} />
          <ButtonComponent title="Kích hoạt thiết bị mới" onPress={openActivateModal} variant="secondary" />
        </View>
      ) : (
        <>
          <FlatList
            data={devices}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
                <TouchableOpacity
                onPress={() => handleSelectDevice(item)}
                style={{ borderWidth: 1, borderColor: 'black', borderRadius: 20, padding: 10 }}
                >
                <Row>
                <MaterialIcons name="door-sliding" size={30} color="black" />
                <Spacer width={10} />
                <TextComponent size={20} weight='bold'>{item.name ?? '-'}</TextComponent>
                </Row>

                <Spacer height={10} />
                <Row>
                    <FontAwesome name="check-circle" size={30} color="black" />
                    <Spacer width={15} />
                    <TextComponent>{getStatusText(item.status)}</TextComponent>
                </Row>

                <Spacer height={10} />
                <Row>
                    <AntDesign
                        name={item.lockState === 'opened' ? 'unlock' : 'lock'}
                        size={30}
                        color="black"
                    />
                    <Spacer width={12} />
                    <TextComponent>{getLockStateText(item.lockState)}</TextComponent>
                </Row>

                </TouchableOpacity>
            )}
            />
          <View style={{ marginTop: 20 }}>
            <ButtonComponent title="Kích hoạt thiết bị mới" onPress={openActivateModal} variant="secondary" />
          </View>
        </>
      )}
     <Modal visible={controlModalVisible} animationType="slide" transparent>
        <View style={styles.centeredView}>
            <View style={styles.modalView}>
            {selectedDevice && (
                <>
                <Row justify='space-around' style={{width: '100%'}}>
                <MaterialIcons name="door-sliding" size={100} color="black" />
                <Col>
                <TextComponent
                    text={`${selectedDevice.name}`}
                    size={18}
                    weight="600"
                    style={{ marginBottom: 12 }}
                />
                <Row>

                 <AntDesign
                    name={selectedDevice.lockState === 'opened' ? 'unlock' : 'lock'}
                    size={30}
                    color="black"
                />
                <Spacer width={10} />
                <TextComponent>{getLockStateText(selectedDevice.lockState)}</TextComponent>
                </Row>
                </Col>
                </Row>
                <Spacer height={20} />

                <ButtonComponent
                    title={selectedDevice.lockState === 'opened' ? 'Đóng cửa' : 'Mở cửa'}
                    onPress={handleToggleLock}
                    variant={selectedDevice.lockState === 'opened' ? 'secondary' : 'primary'}
                    disabled={sendingCommand}
                    style={{ width: '50%', height: 150, borderRadius: 75 }}
                />

                <Spacer height={20} />
                <ButtonComponent
                    title="Thoát"
                    onPress={() => setControlModalVisible(false)}
                    variant="outline"
                />
                </>
            )}
            </View>
        </View>
        </Modal>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <TextComponent text="Kích hoạt thiết bị" size={18} weight="600" style={{ marginBottom: 12 }} />
            <ScrollView>
            <Row style={{width: '100%'}}>
                <InputComponent
                    label="Tên cửa"
                    value={nameInput}
                    onChangeText={setNameInput}
                    style={{width: 300}}
                />
            </Row>
                {nameError ? <Text style={{ color: 'red', marginTop: 4 }}>{nameError}</Text> : null}

            <Spacer height={20} />
            <Row style={{ width: '100%' }}>
            <InputComponent
                label="Mã kích hoạt"
                value={codeInput}
                onChangeText={setCodeInput}
                style={{ width: 300 }}
                error={codeError}
            />
            </Row>
                {generalError ? <Text style={{ color: 'red', marginTop: 5 }}>{generalError}</Text> : null}

            <Spacer height={20} />
            <Row style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                <ButtonComponent title="Hủy" onPress={() => setModalVisible(false)} variant='outline' />
                <ButtonComponent title="Kích hoạt" onPress={handleActivate} variant='primary' style={{width: 100}}/>
            </Row>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}
