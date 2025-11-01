// FILE: app/index.jsx
import { 
  Text, 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  FlatList, 
  Alert 
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect, useRef } from "react";
import * as SQLite from 'expo-sqlite';

export default function Index() {
  const router = useRouter();
  const [expenses, setExpenses] = useState([]);
  const clearTimeoutRef = useRef(null);

  // Khởi tạo database - Câu 1
  useEffect(() => {
    initDatabase();
    loadExpenses();
  }, []);

  const initDatabase = async () => {
    try {
      const db = await SQLite.openDatabaseAsync('expenseTracker.db');
      
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS expenses (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          amount REAL NOT NULL,
          createdAt TEXT NOT NULL,
          type TEXT NOT NULL
        );
      `);
    } catch (error) {
      console.error('Error initializing database:', error);
    }
  };

  const loadExpenses = async () => {
    try {
      const db = await SQLite.openDatabaseAsync('expenseTracker.db');
      const result = await db.getAllAsync('SELECT * FROM expenses ORDER BY createdAt DESC');
      setExpenses(result);
    } catch (error) {
      console.error('Error loading expenses:', error);
    }
  };

  // Reload khi quay lại từ màn hình add
  useEffect(() => {
    const unsubscribe = router.subscribe?.((event) => {
      if (event.type === 'focus') {
        loadExpenses();
      }
    });

    return () => unsubscribe?.();
  }, []);

  // Câu 3d: Xóa tất cả (useRef để clear timeout)
  const handleClearDatabase = () => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc muốn xóa tất cả dữ liệu?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            // Sử dụng useRef để clear timeout
            if (clearTimeoutRef.current) {
              clearTimeout(clearTimeoutRef.current);
            }

            clearTimeoutRef.current = setTimeout(async () => {
              try {
                const db = await SQLite.openDatabaseAsync('expenseTracker.db');
                await db.runAsync('DELETE FROM expenses');
                loadExpenses();
                Alert.alert('Thành công', 'Đã xóa tất cả dữ liệu');
              } catch (error) {
                console.error('Error clearing database:', error);
              }
            }, 300);
          }
        }
      ]
    );
  };

  // Tính tổng thu, chi
  const totalIncome = expenses
    .filter(item => item.type === 'Thu')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = expenses
    .filter(item => item.type === 'Chi')
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <SafeAreaView style={styles.container}>
      {/* Câu 1c: Header với tiêu đề "EXPENSE TRACKER" */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EXPENSE TRACKER</Text>
        <TouchableOpacity onPress={handleClearDatabase}>
          <Ionicons name="trash-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Thống kê tổng quan */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Ionicons name="trending-down" size={24} color="#F44336" />
          <Text style={styles.summaryLabel}>Chi tiêu</Text>
          <Text style={[styles.summaryAmount, { color: '#F44336' }]}>
            {totalExpense.toLocaleString('vi-VN')}đ
          </Text>
        </View>

        <View style={[styles.summaryCard, { backgroundColor: '#E3F2FD' }]}>
          <Ionicons name="wallet" size={24} color="#2196F3" />
          <Text style={styles.summaryLabel}>Số dư</Text>
          <Text style={[
            styles.summaryAmount, 
            { color: balance >= 0 ? '#4CAF50' : '#F44336' }
          ]}>
            {balance.toLocaleString('vi-VN')}đ
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Ionicons name="trending-up" size={24} color="#4CAF50" />
          <Text style={styles.summaryLabel}>Thu nhập</Text>
          <Text style={[styles.summaryAmount, { color: '#4CAF50' }]}>
            {totalIncome.toLocaleString('vi-VN')}đ
          </Text>
        </View>
      </View>

      {/* Câu 1d: Danh sách Item sử dụng FlatList */}
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ExpenseItem item={item} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="file-tray-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Chưa có khoản thu chi nào</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />

      {/* Câu 3b: Nút Add */}
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => router.push("/add-expense")}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// Câu 2 (1đ): Component Item hiển thị Thu-Chi
// Hiển thị: Tên khoản chi (title), Số tiền (amount), Ngày tạo (createdAt), Loại (Thu/Chi)
function ExpenseItem({ item }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <View style={styles.itemContainer}>
      <View style={styles.itemLeft}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemDate}>{formatDate(item.createdAt)}</Text>
      </View>
      <View style={styles.itemRight}>
        <Text style={[
          styles.itemAmount,
          item.type === 'Thu' ? styles.income : styles.expense
        ]}>
          {item.type === 'Thu' ? '+' : '-'}{item.amount.toLocaleString('vi-VN')}đ
        </Text>
        <View style={[
          styles.typeBadge,
          item.type === 'Thu' ? styles.incomeBadge : styles.expenseBadge
        ]}>
          <Text style={[
            styles.typeText,
            item.type === 'Thu' ? { color: '#4CAF50' } : { color: '#F44336' }
          ]}>
            {item.type}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  summaryContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  summaryAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 4,
  },
  listContent: {
    padding: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  itemLeft: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemDate: {
    fontSize: 13,
    color: '#999',
  },
  itemRight: {
    alignItems: 'flex-end',
  },
  itemAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  income: {
    color: '#4CAF50',
  },
  expense: {
    color: '#F44336',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  incomeBadge: {
    backgroundColor: '#E8F5E9',
  },
  expenseBadge: {
    backgroundColor: '#FFEBEE',
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#4CAF50',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});