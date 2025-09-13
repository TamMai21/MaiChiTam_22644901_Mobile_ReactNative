import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Linking,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.productRow}>
        <Image
          source={require("./assets/usb.png")} 
          style={styles.productImage}
        />
        <Text style={styles.productTitle}>
          USB Bluetooth Music Receiver HJX-001 - Biến loa thường thành loa bluetooth
        </Text>
      </View>

      <Text style={styles.label}>Cực kỳ hài lòng</Text>

      <View style={styles.starRow}>
        {[1, 2, 3, 4, 5].map((i) => (
          <TouchableOpacity key={i} onPress={() => setRating(i)}>
            <Ionicons
              name={i <= rating ? "star" : "star-outline"}
              size={32}
              color="gold"
            />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.imageBtn}>
        <Ionicons name="camera" size={24} color="black" style={{ marginRight: 8 }} />
        <Text>Thêm hình ảnh</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.textInput}
        placeholder="Hãy chia sẻ những điều mà bạn thích về sản phẩm"
        placeholderTextColor="#999"
        value={review}
        onChangeText={setReview}
        multiline
      />

      <Text
        style={styles.link}
        onPress={() => Linking.openURL("https://meet.google.com/nsj-ojwi-xpp")}
      >
        https://meet.google.com/nsj-ojwi-xpp
      </Text>

      <TouchableOpacity style={styles.submitBtn}>
        <Text style={styles.submitText}>Gửi</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    padding: 16,
    alignItems: "center",
  },
  productRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  productImage: {
    width: 60,
    height: 60,
    marginRight: 10,
    resizeMode: "contain",
  },
  productTitle: {
    flex: 1,
    fontWeight: "bold",
    fontSize: 14,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  starRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  imageBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4a90e2",
    padding: 12,
    borderRadius: 5,
    marginBottom: 20,
    width: "100%",
    justifyContent: "center",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    height: 100,
    width: "100%",
    padding: 10,
    textAlignVertical: "top",
    marginBottom: 10,
  },
  link: {
    color: "blue",
    textDecorationLine: "underline",
    marginBottom: 20,
  },
  submitBtn: {
    backgroundColor: "#1976d2",
    borderRadius: 5,
    paddingVertical: 12,
    paddingHorizontal: 32,
    width: "100%",
    alignItems: "center",
  },
  submitText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
