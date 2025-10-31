import React, { useState } from 'react';
import { TextComponent, Spacer, Container, Row, Col } from '@/components';
import { useAuthStore } from '@/hooks/useAuthStore';
import { useNavigation, useRouter } from 'expo-router';
import { ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';

const SettingsScreen = () => {
  const ownerEmail = useAuthStore((s) => s.ownerEmail);
  const navigation = useNavigation();
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
      router.replace('/login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container style={{padding: 16}}>
      <Spacer height={50} />
      <Row 
          justify='space-between' 
          style={{
            borderBottomColor: '#ccc',
            borderBottomWidth: 2,
            paddingBottom: 20,
        }}>
      <TouchableOpacity onPress={() => (navigation as any).navigate('History')}>
        <Row>
        <AntDesign name="arrow-left" size={24} color="black" />
        <Spacer width={8} />
        </Row>
      </TouchableOpacity>
      <TextComponent text="Cài đặt" size={20} weight="bold" />
      <TouchableOpacity onPress={() => (navigation as any).navigate('Settings')}>
        <Row>
        <Spacer width={8} />
        <Ionicons name="settings-outline" size={24} color="black" />
        </Row>
      </TouchableOpacity>
      </Row>
      <Row>
      <Image source={require("../../../assets/images/avatar.jpg")} style={{height: 100, width: 100, borderRadius: 50}} resizeMode='cover'/>
      <Col>
      <TextComponent text={`${ownerEmail ?? 'Chưa đăng nhập'}`} size={16} />
      </Col>
      </Row>
      <Col align='start'>
        <Col style={{padding: 20, gap: 30}}>
          <TouchableOpacity>
            <Row style={{gap: 20}}>
              <MaterialIcons name="email" size={30} color="black" />
              <TextComponent text='Liên kết email' size={20}/>
            </Row>
          </TouchableOpacity>
          <TouchableOpacity>
            <Row style={{gap: 20}}>
              <MaterialIcons name="security" size={30} color="black" />
              <TextComponent text='Chính sách bảo mật' size={20}/>
            </Row>
          </TouchableOpacity>
          <TouchableOpacity>
            <Row style={{gap: 20}}>
              <AntDesign name="plus-circle" size={30} color="black" />
              <TextComponent text='Thêm Thiết bị' size={20}/>
            </Row>
          </TouchableOpacity>
        </Col>
        <Spacer height={20}/>
        <Row justify='center' style={{ width: '100%'}}> 
          <TouchableOpacity
            onPress={handleLogout}
            disabled={loading}
            style={{
              padding: 12,
              backgroundColor: loading ? '#ccc' : '#007bff',
              borderRadius: 16,
              alignItems: 'center',
            }}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <TextComponent text="Đăng xuất" color="#fff" size={16} />
            )}
          </TouchableOpacity>
        </Row>
      </Col>
    </Container>
  );
};

export default SettingsScreen;