import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  Modal,
  Alert,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Màn hình chính - Danh sách chi tiêu
function ExpenseTrackerScreen({ onNavigateToAdd }) {
  const [expenses, setExpenses] = useState([
    { id: '1', title: 'Mua sắm tạp hóa', amount: 250000, createdAt: '2024-10-28', type: 'Chi' },
    { id: '2', title: 'Lương tháng 10', amount: 15000000, createdAt: '2024-10-25', type: 'Thu' },
    { id: '3', title: 'Tiền điện', amount: 450000, createdAt: '2024-10-20', type: 'Chi' },
  ]);

  const clearTimeoutRef = useRef(null);

  // Tính tổng thu và chi
  const totalIncome = expenses
    .filter(item => item.type === 'Thu')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = expenses
    .filter(item => item.type === 'Chi')
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;

  const handleAddExpense = (newExpense) => {
    setExpenses([...expenses, { ...newExpense, id: Date.now().toString() }]);
  };

  const handleClearDatabase = () => {
    Alert.alert(
      'Xóa tất cả',
      'Bạn có chắc muốn xóa tất cả khoản thu chi?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            if (clearTimeoutRef.current) clearTimeout(clearTimeoutRef.current);
            clearTimeoutRef.current = setTimeout(() => {
              setExpenses([]);
            }, 300);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EXPENSE TRACKER</Text>
        <TouchableOpacity onPress={handleClearDatabase}>
          <Ionicons name="trash-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Thống kê tổng quan */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Ionicons name="trending-down-outline" size={24} color="#F44336" />
          <Text style={styles.summaryLabel}>Chi tiêu</Text>
          <Text style={styles.summaryAmount}>{totalExpense.toLocaleString('vi-VN')}đ</Text>
        </View>

        <View style={[styles.summaryCard, styles.balanceCard]}>
          <Ionicons name="wallet-outline" size={24} color="#2196F3" />
          <Text style={styles.summaryLabel}>Số dư</Text>
          <Text
            style={[
              styles.summaryAmount,
              { color: balance >= 0 ? '#4CAF50' : '#F44336' },
            ]}
          >
            {balance.toLocaleString('vi-VN')}đ
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Ionicons name="trending-up-outline" size={24} color="#4CAF50" />
          <Text style={styles.summaryLabel}>Thu nhập</Text>
          <Text style={styles.summaryAmount}>{totalIncome.toLocaleString('vi-VN')}đ</Text>
        </View>
      </View>

      {/* Danh sách */}
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExpenseItem item={item} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Chưa có khoản thu chi nào</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />

      {/* Nút thêm */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => onNavigateToAdd(handleAddExpense)}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

// Component Item hiển thị từng khoản thu/chi
function ExpenseItem({ item }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <View style={styles.itemContainer}>
      <View style={styles.itemLeft}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemDate}>{formatDate(item.createdAt)}</Text>
      </View>
      <View style={styles.itemRight}>
        <Text
          style={[
            styles.itemAmount,
            item.type === 'Thu' ? styles.income : styles.expense,
          ]}
        >
          {item.type === 'Thu' ? '+' : '-'}
          {item.amount.toLocaleString('vi-VN')}đ
        </Text>
        <View
          style={[
            styles.typeBadge,
            item.type === 'Thu' ? styles.incomeBadge : styles.expenseBadge,
          ]}
        >
          <Text style={styles.typeText}>{item.type}</Text>
        </View>
      </View>
    </View>
  );
}

// Màn hình thêm chi tiêu mới
function AddExpenseScreen({ onSave, onClose }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Chi');

  const handleSave = () => {
    if (!title.trim() || !amount.trim()) {
      Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin');
      return;
    }

    const newExpense = {
      title: title.trim(),
      amount: parseFloat(amount),
      createdAt: new Date().toISOString().split('T')[0],
      type: type,
    };

    onSave(newExpense);
    onClose();
  };

  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Thêm khoản {type}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formContainer}>
            <Text style={styles.label}>Loại (Thu / Chi)</Text>
            <View style={styles.typeContainer}>
              <TouchableOpacity
                style={[styles.typeButton, type === 'Thu' && styles.typeButtonActive]}
                onPress={() => setType('Thu')}
              >
                <Ionicons
                  name="trending-up-outline"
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
                style={[styles.typeButton, type === 'Chi' && styles.typeButtonActive]}
                onPress={() => setType('Chi')}
              >
                <Ionicons
                  name="trending-down-outline"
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

            <Text style={styles.label}>Tên khoản chi</Text>
            <TextInput
              style={styles.input}
              placeholder="Ví dụ: Mua sắm tạp hóa"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>Số tiền</Text>
            <TextInput
              style={styles.input}
              placeholder="Ví dụ: 250000"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />

            <Text style={styles.label}>Ngày tạo</Text>
            <View style={styles.dateDisplay}>
              <Text>{new Date().toLocaleDateString('vi-VN')}</Text>
            </View>
          </ScrollView>

          <TouchableOpacity
            style={[
              styles.saveButton,
              { backgroundColor: type === 'Thu' ? '#4CAF50' : '#F44336' },
            ]}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

// App chính
export default function App() {
  const [showAddScreen, setShowAddScreen] = useState(false);
  const [handleAddExpense, setHandleAddExpense] = useState(null);

  return (
    <View style={{ flex: 1 }}>
      <ExpenseTrackerScreen
        onNavigateToAdd={(addFunction) => {
          setHandleAddExpense(() => addFunction);
          setShowAddScreen(true);
        }}
      />
      {showAddScreen && (
        <AddExpenseScreen
          onSave={handleAddExpense}
          onClose={() => setShowAddScreen(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Giữ nguyên các style cũ, không thay đổi
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    backgroundColor: '#4CAF50',
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  summaryContainer: { flexDirection: 'row', padding: 16, gap: 12 },
  summaryCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  balanceCard: { backgroundColor: '#E3F2FD' },
  summaryLabel: { fontSize: 12, color: '#666', marginTop: 4 },
  summaryAmount: { fontSize: 16, fontWeight: 'bold', color: '#333', marginTop: 4 },
  listContent: { padding: 16 },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
  },
  itemLeft: { flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 4 },
  itemDate: { fontSize: 13, color: '#999' },
  itemRight: { alignItems: 'flex-end' },
  itemAmount: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  income: { color: '#4CAF50' },
  expense: { color: '#F44336' },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  incomeBadge: { backgroundColor: '#E8F5E9' },
  expenseBadge: { backgroundColor: '#FFEBEE' },
  typeText: { fontSize: 12, fontWeight: '500' },
  emptyContainer: { alignItems: 'center', paddingVertical: 40 },
  emptyText: { fontSize: 16, color: '#999' },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#4CAF50',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  formContainer: { padding: 20 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 16 },
  typeContainer: { flexDirection: 'row', gap: 12 },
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
  typeButtonActive: { backgroundColor: '#4CAF50', borderColor: '#4CAF50' },
  typeButtonText: { fontSize: 16, fontWeight: '600', color: '#666' },
  typeButtonTextActive: { color: '#fff' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  dateDisplay: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#f9f9f9',
  },
  saveButton: {
    margin: 20,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
