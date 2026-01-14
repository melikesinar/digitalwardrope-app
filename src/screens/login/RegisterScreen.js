import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from "react-native";

// TEMA RENGİ
const THEME_COLOR = "#E91E63"; 

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (name === "" || email === "" || password === "") {
      Alert.alert("Eksik Bilgi", "Lütfen tüm alanları doldurun.");
      return;
    }
    // Kayıt başarılı varsayıyoruz ve Ana Sayfaya yönlendiriyoruz
    console.log("Kayıt olundu:", email);
    
    // Kayıt olduktan sonra direkt giriş yapmış sayıp Home'a atıyoruz
    navigation.replace("Home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header - Geri Dön Butonu ile */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingRight: 15 }}>
            <Text style={{ fontSize: 24, color: "#333" }}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Kayıt Ol</Text>
          <View style={{ width: 24 }} /> 
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.welcomeText}>Aramıza Katılın</Text>
          <Text style={styles.subText}>Stil yolculuğuna başlamak için hesap oluştur.</Text>

          {/* İsim Soyisim */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>AD SOYAD</Text>
            <TextInput
              style={styles.input}
              placeholder="Adınız Soyadınız"
              placeholderTextColor="#ccc"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* E-posta */}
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

          {/* Şifre */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>ŞİFRE</Text>
            <TextInput
              style={styles.input}
              placeholder="******"
              placeholderTextColor="#ccc"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* Kayıt Ol Butonu - ARTIK PEMBE */}
          <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
            <Text style={styles.registerButtonText}>HESAP OLUŞTUR</Text>
          </TouchableOpacity>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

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
  headerTitle: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: THEME_COLOR // Başlık Pembe
  },
  contentContainer: { padding: 24, marginTop: 10 },
  welcomeText: { fontSize: 24, fontWeight: "bold", color: "#111", marginBottom: 5 },
  subText: { fontSize: 14, color: "#666", marginBottom: 30 },
  inputWrapper: { marginBottom: 20 },
  label: { fontSize: 12, fontWeight: "600", color: "#666", marginBottom: 8, textTransform: "uppercase" },
  input: {
    height: 50,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: "#333",
  },
  registerButton: {
    marginTop: 10,
    height: 56,
    backgroundColor: THEME_COLOR, // BUTON PEMBE
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: THEME_COLOR,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  registerButtonText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
});

export default RegisterScreen;