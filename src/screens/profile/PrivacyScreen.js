import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function PrivacyScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gizlilik Politikası</Text>
        <View style={{width: 24}}/>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.text}>
          Stil Günlüğüm uygulaması, kişisel verilerinizi sadece telefonunuzun hafızasında (yerel olarak) saklar. 
          {"\n\n"}
          Fotoğraflarınız ve kombin verileriniz herhangi bir sunucuya yüklenmez veya üçüncü şahıslarla paylaşılmaz.
          {"\n\n"}
          Verilerinizi tamamen silmek isterseniz, Profil ekranındaki "Uygulamayı Sıfırla" seçeneğini kullanabilirsiniz.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40 },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 20, paddingBottom: 15, borderBottomWidth: 1, borderColor: "#eee"
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  content: { padding: 20 },
  text: { fontSize: 16, lineHeight: 24, color: '#444' }
});