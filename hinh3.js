import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";

export default function App() {
  const [quantity, setQuantity] = useState(1);

  const increase = () => setQuantity(quantity + 1);
  const decrease = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  const price = 141800;
  const total = price * quantity;

  return (
    <ScrollView style={styles.container}>

      <View style={styles.productBox}>
        <Image
          source={require("./assets/book.png")} 
          style={styles.productImage}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.productTitle}>
            Nguyên hàm, Tích phân và ứng dụng
          </Text>
          <Text style={styles.supplier}>Cung cấp bởi Tiki Trading</Text>
          <Text style={styles.price}>{price.toLocaleString()} đ</Text>
          <Text style={styles.oldPrice}>141.800 đ</Text>

          <View style={styles.quantityRow}>
            <TouchableOpacity style={styles.qtyBtn} onPress={decrease}>
              <Text>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyText}>{quantity}</Text>
            <TouchableOpacity style={styles.qtyBtn} onPress={increase}>
              <Text>+</Text>
            </TouchableOpacity>

            <TouchableOpacity style={{ marginLeft: 20 }}>
              <Text style={{ color: "#1976d2" }}>Mua sau</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.discountRow}>
        <TextInput
          style={styles.discountInput}
          placeholder="Mã giảm giá"
          placeholderTextColor="#333"
        />
        <TouchableOpacity style={styles.applyBtn}>
          <Text style={styles.applyText}>Áp dụng</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Tạm tính</Text>
        <Text style={styles.total}>{total.toLocaleString()} đ</Text>
      </View>

      <View style={styles.row}>
        <Text style={[styles.label, { fontWeight: "bold" }]}>Thành tiền</Text>
        <Text style={[styles.total, { color: "red" }]}>
          {total.toLocaleString()} đ
        </Text>
      </View>

      <TouchableOpacity style={styles.checkoutBtn}>
        <Text style={styles.checkoutText}>TIẾN HÀNH ĐẶT HÀNG</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  productBox: {
    flexDirection: "row",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
  },
  productImage: {
    width: 80,
    height: 100,
    marginRight: 10,
    resizeMode: "contain",
  },
  productTitle: {
    fontWeight: "bold",
    fontSize: 16,
  },
  supplier: {
    color: "#555",
    marginBottom: 5,
  },
  price: {
    color: "red",
    fontSize: 16,
    fontWeight: "bold",
  },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "#999",
    marginBottom: 10,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 5,
    width: 30,
    alignItems: "center",
  },
  qtyText: {
    marginHorizontal: 10,
    fontWeight: "bold",
  },
  discountRow: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  discountInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
  },
  applyBtn: {
    backgroundColor: "#1976d2",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  applyText: {
    color: "#fff",
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
  },
  total: {
    fontSize: 16,
    fontWeight: "bold",
  },
  checkoutBtn: {
    backgroundColor: "red",
    paddingVertical: 15,
    borderRadius: 5,
    alignItems: "center",
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
