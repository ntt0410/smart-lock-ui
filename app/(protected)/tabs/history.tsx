import '@/services/socketService';
import { useLogStore } from '@/hooks/useLogStore';
import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { timeAgo } from '@/utils/times/time';
import { Container, Row, Spacer, TextComponent } from '@/components';
import { AntDesign } from '@expo/vector-icons';
import { useNavigation } from 'expo-router';
import { styles } from '@/styles/globalStyles';

export default function HistoryScreen() {
  const logs = useLogStore((state) => state.logs);
  const navigation = useNavigation()

  const getColor = (type: string, status?: string) => {
    if (status === 'open' || status === 'close') return '#4CAF50';
    if (status === 'vibration') return '#FFC107';
    if (status === 'break') return '#F44336';
    return '#000';
  };

  const renderItem = ({ item }: any) => {
    if (item.type === 'command') return null;

    return (
      <View style={styles.logItem}>
        <Text style={[styles.type, { color: getColor(item.type, item.status) }]}>
          {item.type === 'status' ? 'TRẠNG THÁI' : item.type.toUpperCase()}
        </Text>
        <Text style={{ color: getColor(item.type, item.status) }}>
          {item.message}
        </Text>
        <Text style={styles.timestamp}>{timeAgo(item.timestamp)}</Text>
      </View>
    );
  };

  return (
    <Container style={{padding: 16}}>
      <Spacer height={50} />
      <Row justify='space-between'>
      <TouchableOpacity onPress={() => (navigation as any).navigate('Detail')}>
        <Row>
        <AntDesign name="arrow-left" size={24} color="black" />
        <Spacer width={8} />
        </Row>
      </TouchableOpacity>
      <TextComponent text="Lịch sử" size={20} weight="bold" />
      <TouchableOpacity onPress={() => (navigation as any).navigate('Settings')}>
        <Row>
        <Spacer width={8} />
        <AntDesign name="arrow-right" size={24} color="black" />
        </Row>
      </TouchableOpacity>
      </Row>
      <FlatList
        data={logs}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
      />
    </Container>
  );
}

