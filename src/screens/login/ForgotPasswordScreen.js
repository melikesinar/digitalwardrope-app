import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView
} from "react-native";

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");

  const handleReset = () => {
    if (email === "") {
      Alert.alert("Uyarı", "Lütfen e-posta adresinizi girin.");
      return;
    }
    Alert.alert("Bilgi", "Sıfırlama bağlantısı e-posta adresinize gönderildi.");
    navigation.goBack(); // Giriş ekranına geri döner
  };

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingRight: 15 }}>
            <Text style={{ fontSize: 24, color: "#333" }}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Şifre Sıfırlama</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.subText}>
            E-posta adresinizi girin, size şifrenizi sıfırlamanız için bir bağlantı gönderelim.
          </Text>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>E-POSTA</Text>
            <TextInput
              style={styles.input}
              placeholder="ornek@mail.com"
              placeholderTextColor="#ccc"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleReset}>
            <Text style={styles.loginButtonText}>GÖNDER</Text>
          </TouchableOpacity>
        </View>
    </SafeAreaView>
  );
};

// Aynı stil yapısını kullanıyoruz
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  contentContainer: { padding: 24, marginTop: 10 },
  subText: { fontSize: 14, color: "#666", marginBottom: 30, lineHeight: 20 },
  inputWrapper: { marginBottom: 20 },
  label: { fontSize: 12, fontWeight: "600", color: "#666", marginBottom: 8, textTransform: "uppercase" },
  input: {
    height: 50,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: "#333",
  },
  loginButton: {
    marginTop: 10,
    height: 56,
    backgroundColor: "#111",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  loginButtonText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
});

export default ForgotPasswordScreen;