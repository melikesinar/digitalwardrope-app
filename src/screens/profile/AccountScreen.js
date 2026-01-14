import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
// Context ve Avatar Listesini import et
import { useWardrobe, AVATAR_LIST } from "../../context/WardrobeContext";

export default function AccountScreen() {
  const navigation = useNavigation();
  const { userProfile, updateUserProfile } = useWardrobe();

  const [name, setName] = useState(userProfile.name);
  const [bio, setBio] = useState(userProfile.bio);
  const [selectedAvatarId, setSelectedAvatarId] = useState(userProfile.avatarId || 1);

  const handleSave = () => {
    updateUserProfile({ name, bio, avatarId: selectedAvatarId });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hesap Bilgileri</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveBtn}>Kaydet</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* AVATAR SEÇİMİ */}
        <Text style={styles.label}>Profil Resmi Seç</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.avatarScroll}>
          {AVATAR_LIST.map((avatar) => (
            <TouchableOpacity 
              key={avatar.id} 
              onPress={() => setSelectedAvatarId(avatar.id)}
              style={[
                styles.avatarItem, 
                selectedAvatarId === avatar.id && styles.avatarSelected
              ]}
            >
              <Image source={{ uri: avatar.uri }} style={styles.avatarImg} />
              {selectedAvatarId === avatar.id && (
                <View style={styles.checkIcon}>
                  <Ionicons name="checkmark-circle" size={20} color="#6A1B9A" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.form}>
          <Text style={styles.label}>Ad Soyad / Kullanıcı Adı</Text>
          <TextInput 
            style={styles.input} 
            value={name} 
            onChangeText={setName} 
            placeholder="Adın..."
          />

          <Text style={styles.label}>Biyografi / Durum</Text>
          <TextInput 
            style={styles.input} 
            value={bio} 
            onChangeText={setBio} 
            placeholder="Kısa bir yazı..."
            multiline
          />
        </View>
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
  saveBtn: { color: "#6A1B9A", fontWeight: "bold", fontSize: 16 },
  content: { flex: 1 },
  
  // Avatar Stilleri
  avatarScroll: { paddingHorizontal: 20, marginBottom: 20, marginTop: 10 },
  avatarItem: { marginRight: 15, padding: 2, borderRadius: 40, borderWidth: 2, borderColor: 'transparent' },
  avatarSelected: { borderColor: '#6A1B9A' },
  avatarImg: { width: 70, height: 70, borderRadius: 35 },
  checkIcon: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#fff', borderRadius: 10 },

  form: { padding: 20 },
  label: { color: "#666", marginBottom: 8, fontWeight: "600", fontSize: 14 },
  input: {
    backgroundColor: "#f9f9f9", padding: 15, borderRadius: 12,
    marginBottom: 20, borderWidth: 1, borderColor: "#eee", fontSize: 16
  }
});