import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
// Context ve Avatar listesini alıyoruz
import { useWardrobe, AVATAR_LIST } from "../../context/WardrobeContext"; 

// TEMA RENGİ (Login sayfasıyla uyumlu)
const THEME_COLOR = "#E91E63"; 
const THEME_LIGHT = "#FCE4EC"; // Açık pembe (İkon arkası için)

export default function ProfileScreen() {
  const navigation = useNavigation();
  // logoutUser fonksiyonunu context'ten çektik
  const { clearAllData, wardrobe, userProfile, logoutUser } = useWardrobe();

  // Seçili avatarı bul (Eğer yoksa listenin başındaki varsayılanı kullan)
  const currentAvatar = AVATAR_LIST.find(a => a.id === userProfile.avatarId) || AVATAR_LIST[0];

  // Uygulamayı Sıfırla (Tehlikeli Veri Silme)
  const handleResetApp = () => {
    Alert.alert(
      "Verileri Sıfırla",
      "Tüm kıyafetlerin, kombinlerin ve takvim kayıtların silinecek. Emin misin?",
      [
        { text: "Vazgeç", style: "cancel" },
        { 
          text: "Evet, Sil", 
          style: "destructive", 
          onPress: () => {
            clearAllData();
            Alert.alert("Başarılı", "Uygulama sıfırlandı.");
          } 
        }
      ]
    );
  };

  // --- ÇIKIŞ YAP (GÜNCELLENDİ) ---
  const handleLogout = () => {
    Alert.alert(
      "Çıkış Yap",
      "Hesabınızdan çıkış yapmak istediğinize emin misiniz?",
      [
        { text: "Vazgeç", style: "cancel" },
        { 
          text: "Çıkış Yap", 
          style: "destructive", // iOS'ta kırmızı/pembe görünür
          onPress: () => {
            // 1. Context'ten çıkış işlemini yap
            logoutUser(); 
            
            // 2. Navigation Stack'i sıfırla ve Login'e git
            // (Böylece geri tuşuna basınca tekrar profile dönemez)
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          } 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profilim</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Profil Kartı */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            {/* Dinamik Avatar */}
            <Image 
              source={{ uri: currentAvatar.uri }} 
              style={styles.avatar} 
            />
            {/* Düzenleme ikonu */}
            <TouchableOpacity 
                style={styles.editIcon} 
                onPress={() => navigation.navigate("Account")}
            >
              <Ionicons name="pencil" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.userName}>{userProfile?.name || "Kullanıcı"}</Text>
          <Text style={styles.userBio}>{userProfile?.bio || "Stil Günlüğüm"}</Text>

          {/* İstatistikler */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{wardrobe.length}</Text>
              <Text style={styles.statLabel}>Kıyafet</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{userProfile.isPro ? "Pro" : "Free"}</Text>
              <Text style={styles.statLabel}>Üyelik</Text>
            </View>
          </View>
        </View>

        {/* Menü Seçenekleri */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Ayarlar</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate("Account")}
          >
            <View style={styles.menuIconBox}><Ionicons name="person-outline" size={20} color={THEME_COLOR} /></View>
            <Text style={styles.menuText}>Hesap Bilgileri</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate("Notifications")}
          >
            <View style={styles.menuIconBox}><Ionicons name="notifications-outline" size={20} color={THEME_COLOR} /></View>
            <Text style={styles.menuText}>Bildirimler</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate("Privacy")}
          >
            <View style={styles.menuIconBox}><Ionicons name="lock-closed-outline" size={20} color={THEME_COLOR} /></View>
            <Text style={styles.menuText}>Gizlilik</Text>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        </View>

        {/* Veri Yönetimi */}
        <View style={styles.menuSection}>
            <Text style={styles.sectionTitle}>Veri Yönetimi</Text>
            
            <TouchableOpacity style={styles.menuItem} onPress={handleResetApp}>
                <View style={[styles.menuIconBox, { backgroundColor: '#FFEBEE' }]}>
                    <Ionicons name="trash-outline" size={20} color="#D32F2F" />
                </View>
                <Text style={[styles.menuText, { color: '#D32F2F' }]}>Uygulamayı Sıfırla</Text>
            </TouchableOpacity>

             <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
                <View style={[styles.menuIconBox, { backgroundColor: '#eee' }]}>
                    <Ionicons name="log-out-outline" size={20} color="#666" />
                </View>
                <Text style={styles.menuText}>Çıkış Yap</Text>
            </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#333" },
  backBtn: { padding: 5 },

  profileCard: {
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  avatarContainer: { position: 'relative', marginBottom: 15 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  editIcon: {
    position: 'absolute', bottom: 0, right: 0,
    backgroundColor: THEME_COLOR, // Pembe
    padding: 6, borderRadius: 20,
    borderWidth: 2, borderColor: '#fff'
  },
  userName: { fontSize: 22, fontWeight: "bold", color: "#333" },
  userBio: { fontSize: 14, color: "#888", marginBottom: 20 },
  
  statsRow: { flexDirection: 'row', alignItems: 'center', width: '60%', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 18, fontWeight: "bold", color: THEME_COLOR }, // Pembe
  statLabel: { fontSize: 12, color: "#888" },
  divider: { width: 1, height: 30, backgroundColor: '#eee' },

  menuSection: { paddingHorizontal: 20, marginTop: 25 },
  sectionTitle: { fontSize: 14, fontWeight: "700", color: "#aaa", marginBottom: 10, textTransform:'uppercase' },
  menuItem: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: "#f9f9f9"
  },
  menuIconBox: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: THEME_LIGHT, // Açık Pembe
    justifyContent: "center", alignItems: "center", marginRight: 15
  },
  menuText: { flex: 1, fontSize: 16, fontWeight: "500", color: "#333" },
});