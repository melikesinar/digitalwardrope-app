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

// İSTEDİĞİN PEMBE TONU (Buradan değiştirebilirsin)
const THEME_COLOR = "#E91E63"; 

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // 1. Boş Alan Kontrolü
    if (email === "" || password === "") {
      Alert.alert("Eksik Bilgi", "Lütfen tüm alanları doldurun.");
      return;
    }

    // 2. KULLANICI KONTROLÜ (Simülasyon)
    // Gerçek backend olmadığı için sadece 'test@mail.com' ile girişe izin veriyoruz.
    // Başka bir şey yazılırsa "Kayıt Olun" uyarısı çıkacak.
    if (email.toLowerCase() === "test@mail.com" && password === "123456") {
      // Başarılı Giriş
      navigation.replace("Home");
    } else {
      // Başarısız - Rastgele değer girildiğinde:
      Alert.alert(
        "Kayıt Bulunamadı",
        "Girdiğiniz bilgilere ait bir hesap bulamadık. Lütfen önce kayıt olun.",
        [
          { text: "Tekrar Dene", style: "cancel" },
          { 
            text: "Kayıt Ol", 
            onPress: () => navigation.navigate("Register"),
            style: "default" 
          }
        ]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Giriş Yap</Text>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.welcomeText}>Tekrar Hoş Geldiniz</Text>
          <Text style={styles.subText}>Dijital gardırobunuza erişmek için giriş yapın.</Text>

          {/* E-posta */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>E-POSTA</Text>
            <TextInput
              style={styles.input}
              placeholder="test@mail.com" // İpucu olsun diye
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
              placeholder="123456" // İpucu
              placeholderTextColor="#ccc"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* Giriş Butonu - ARTIK PEMBE */}
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>GİRİŞ YAP</Text>
          </TouchableOpacity>

          {/* Alt Linkler - PEMBE VURGULU */}
          <TouchableOpacity 
            style={styles.linkButton} 
            onPress={() => navigation.navigate("Register")}
          >
            <Text style={styles.linkText}>
              Hesabın yok mu? <Text style={{fontWeight: 'bold', color: THEME_COLOR}}>Kayıt Ol</Text>
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={{ marginTop: 15, alignSelf: 'center' }} 
            onPress={() => navigation.navigate("ForgotPassword")}
          >
            <Text style={{ color: '#999', fontSize: 13 }}>Şifremi Unuttum</Text>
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
    justifyContent: "center",
    paddingHorizontal: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: THEME_COLOR }, // Başlık Pembe
  contentContainer: { padding: 24, marginTop: 20 },
  welcomeText: { fontSize: 26, fontWeight: "bold", color: "#333", marginBottom: 5 },
  subText: { fontSize: 14, color: "#666", marginBottom: 30 },
  inputWrapper: { marginBottom: 20 },
  label: { fontSize: 12, fontWeight: "600", color: "#666", marginBottom: 8, textTransform: "uppercase" },
  input: {
    height: 50,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd", // Çerçeveler gri kalsın, daha şık
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: "#333",
  },
  loginButton: {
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
  loginButtonText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
  linkButton: { marginTop: 20, alignItems: "center" },
  linkText: { color: "#666", fontSize: 14 },
});

export default LoginScreen;