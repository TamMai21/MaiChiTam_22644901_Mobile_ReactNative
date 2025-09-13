import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PASSWORD GENERATOR</Text>

      <View style={styles.passwordBox}>
        <Text style={styles.password}></Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Password length</Text>
        <TextInput style={styles.input} keyboardType="numeric" />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Include lower case letters</Text>
        <Switch value={true} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Include upper case letters</Text>
        <Switch value={false} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Include number</Text>
        <Switch value={true} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Include special symbol</Text>
        <Switch value={false} />
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>GENERATE PASSWORD</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a4a",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 20,
  },
  passwordBox: {
    borderWidth: 1,
    borderColor: "#00ff88",
    padding: 15,
    marginBottom: 20,
    minHeight: 50,
    justifyContent: "center",
  },
  password: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  label: {
    color: "white",
    fontSize: 14,
    flex: 1,
  },
  input: {
    width: 60,
    backgroundColor: "white",
    padding: 5,
    textAlign: "center",
    borderRadius: 4,
  },
  button: {
    backgroundColor: "#3b3bbf",
    padding: 15,
    marginTop: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});
