// FILE: app/add-expense.jsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as SQLite from 'expo-sqlite';
import { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddExpense() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Chi');

  // Câu 3a (1đ): Khởi tạo DB khi Item chuyển sang Screen mới
  useEffect(() => {
    initDatabase();
  }, []);

  const initDatabase = async () => {
    try {
      const db = await SQLite.openDatabaseAsync('expenseTracker.db');
      
      // Tạo bảng expenses nếu chưa có
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS expenses (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          amount REAL NOT NULL,
          createdAt TEXT NOT NULL,
          type TEXT NOT NULL
        );
      `);
      
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Error initializing database:', error);
    }
  };

  // Câu 3c (1đ): Nút "Save" lưu vào SQLite DB
  const handleSave = async () => {
    // Validate dữ liệu
    if (!title.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên khoản chi');
      return;
    }

    if (!amount.trim() || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập số tiền hợp lệ');
      return;
    }

    try {
      const db = await SQLite.openDatabaseAsync('expenseTracker.db');
      
      // Insert vào database
      await db.runAsync(
        'INSERT INTO expenses (title, amount, createdAt, type) VALUES (?, ?, ?, ?)',
        [title.trim(), parseFloat(amount), new Date().toISOString(), type]
      );

      Alert.alert('Thành công', `Đã thêm khoản ${type}: ${title}`);
      
      // Quay lại màn hình chính
      router.back();
    } catch (error) {
      console.error('Error saving expense:', error);
      Alert.alert('Lỗi', 'Không thể lưu dữ liệu');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Loại: Thu/Chi */}
        <Text style={styles.label}>Loại (Thu / Chi)</Text>
        <View style={styles.typeContainer}>
          <TouchableOpacity
            style={[
              styles.typeButton,
              type === 'Thu' && styles.typeButtonActiveThu,
            ]}
            onPress={() => setType('Thu')}
          >
            <Ionicons
              name="trending-up"
              size={20}
              color={type === 'Thu' ? '#fff' : '#4CAF50'}
            />
            <Text
              style={[
                styles.typeButtonText,
                type === 'Thu' && styles.typeButtonTextActive,
              ]}
            >
              Thu
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.typeButton,
              type === 'Chi' && styles.typeButtonActiveChi,
            ]}
            onPress={() => setType('Chi')}
          >
            <Ionicons
              name="trending-down"
              size={20}
              color={type === 'Chi' ? '#fff' : '#F44336'}
            />
            <Text
              style={[
                styles.typeButtonText,
                type === 'Chi' && styles.typeButtonTextActive,
              ]}
            >
              Chi
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tên khoản chi (title) */}
        <Text style={styles.label}>Tên khoản chi (title)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ví dụ: Mua sắm tạp hóa"
          value={title}
          onChangeText={setTitle}
        />

        {/* Số tiền (amount) */}
        <Text style={styles.label}>Số tiền (amount)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ví dụ: 250000"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
        />

        {/* Ngày tạo (createdAt) */}
        <Text style={styles.label}>Ngày tạo (createdAt)</Text>
        <View style={styles.dateDisplay}>
          <Ionicons name="calendar-outline" size={20} color="#666" />
          <Text style={styles.dateText}>
            {new Date().toLocaleDateString('vi-VN')}
          </Text>
        </View>
      </ScrollView>

      {/* Câu 3c: Nút "Save" */}
      <TouchableOpacity
        style={[
          styles.saveButton,
          { backgroundColor: type === 'Thu' ? '#4CAF50' : '#F44336' },
        ]}
        onPress={handleSave}
      >
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 16,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    gap: 8,
  },
  typeButtonActiveThu: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  typeButtonActiveChi: {
    backgroundColor: '#F44336',
    borderColor: '#F44336',
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  typeButtonTextActive: {
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  dateDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#f9f9f9',
    gap: 8,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  saveButton: {
    margin: 20,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});