import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// ✅ 1. IMPORTLARI GÜNCELLEDİK: AVATAR_LIST eklendi
import { useWardrobe, AVATAR_LIST } from '../../context/WardrobeContext';

const { width } = Dimensions.get('window');

// --- BASICS LİSTESİ ---
const basics = [
  { id: '1', name: 'Atlet', image: require('../../../assets/kiyafetler/ustler/atlet.png') },
  { id: '2', name: 'Gömlek', image: require('../../../assets/kiyafetler/ustler/gomlek.png') },
  { id: '3', name: 'Kazak', image: require('../../../assets/kiyafetler/ustler/kazak.png') },
  { id: '4', name: 'Tops', image: require('../../../assets/kiyafetler/ustler/tops.png') },
  { id: '5', name: 'T-Shirt', image: require('../../../assets/kiyafetler/ustler/tshirt.png') },
  { id: '6', name: 'Siyah Jean', image: require('../../../assets/kiyafetler/altlar/blackjean.png') },
  { id: '7', name: 'Kot Etek', image: require('../../../assets/kiyafetler/altlar/kotetek.png') },
  { id: '8', name: 'Siyah Elbise', image: require('../../../assets/kiyafetler/elbise/siyahelbise.png') },
  { id: '9', name: 'Blazer', image: require('../../../assets/kiyafetler/dis_giyim/blazer.png') },
  { id: '10', name: 'Kısa Kaban', image: require('../../../assets/kiyafetler/dis_giyim/kisakaban.png') },
  { id: '11', name: 'Airmax', image: require('../../../assets/kiyafetler/ayakkabi/airmax.png') },
  { id: '12', name: 'Bot', image: require('../../../assets/kiyafetler/ayakkabi/bot.png') },
];

export default function HomeScreen() {
  const navigation = useNavigation();

  // ✅ 2. PROFİL VERİSİNİ ÇEKİYORUZ
  const { userProfile } = useWardrobe();
  
  // ✅ 3. SEÇİLİ AVATARI BULUYORUZ (Yoksa varsayılanı al)
  const currentAvatar = AVATAR_LIST.find(a => a.id === userProfile.avatarId) || AVATAR_LIST[0];

  // Pembe Menü Butonu Bileşeni
  const MenuButton = ({ title, icon, screenName }) => (
    <TouchableOpacity 
      style={styles.menuBtn} 
      onPress={() => navigation.navigate(screenName)}
      activeOpacity={0.8}
    >
      <View style={styles.btnLeft}>
        <Ionicons name={icon} size={20} color="#000" />
        <Text style={styles.btnText}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#666" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* --- HEADER --- */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Fit Check</Text>
        
        {/* ✅ 4. ARTIK RESİM DİNAMİK OLARAK GELİYOR */}
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image 
            source={{ uri: currentAvatar.uri }} // Dinamik avatar
            style={styles.profilePic} 
            />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* --- BASICS BÖLÜMÜ --- */}
        <View style={styles.sectionContainer}>
          <TouchableOpacity 
            style={styles.basicsTitleRow} 
            onPress={() => navigation.navigate('Basics')}
          >
            <Text style={styles.sectionTitle}>Basics</Text>
            <Ionicons name="chevron-forward" size={18} color="#333" style={{marginTop: 2}} />
          </TouchableOpacity>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.basicsScrollContent}
          >
            {basics.map(item => (
              <View key={item.id} style={styles.basicItem}>
                <View style={styles.imageContainer}>
                   <Image source={item.image} style={styles.basicImage} />
                </View>
              </View>
            ))}
            
            <TouchableOpacity
              style={styles.arrowButton}
              onPress={() => navigation.navigate('Basics')} 
            >
              <Ionicons name="arrow-forward" size={18} color="#000" />
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* --- MENÜ BUTONLARI --- */}
        <View style={styles.menuContainer}>
          <MenuButton title="Dolabım" icon="shirt-outline" screenName="Wardrobe" />
          <MenuButton title="Kombinler" icon="layers-outline" screenName="Outfits" />
          <MenuButton title="Takvim" icon="calendar-outline" screenName="Calendar" />
          <MenuButton title="İstek Listesi" icon="heart-outline" screenName="Wishlist" />
        </View>

      </ScrollView>

      {/* --- ALT TAB BAR (Görsel Amaçlı) --- */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.navigate("Home")}
        >
          <Ionicons name="home" size={24} color="#000" />
          <Text style={[styles.tabText, { fontWeight: "bold" }]}>
            Ana Sayfa
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 45 },
  
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    marginBottom: 20 
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#000' },
  
  profilePic: { width: 36, height: 36, borderRadius: 18, backgroundColor:'#eee' },

  scrollContent: { paddingBottom: 100 },

  sectionContainer: { marginBottom: 30 },
  basicsTitleRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 15,
    paddingHorizontal: 20,
    alignSelf: 'flex-start'
  },
  sectionTitle: { fontSize: 16, color: '#333', marginRight: 4, fontWeight: '500' },
  
  basicsScrollContent: { paddingLeft: 20, paddingRight: 20 },
  basicItem: { marginRight: 15, alignItems: 'center' },
  imageContainer: {
    width: 70, 
    height: 70,
    borderRadius: 35,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee'
  },
  basicImage: { width: 50, height: 50, resizeMode: 'contain' },
  
  arrowButton: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#eee',
    justifyContent: 'center', alignItems: 'center',
    marginLeft: 5
  },

  menuContainer: { gap: 15, paddingHorizontal: 20 },
  menuBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FCE4EC',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  btnLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  btnText: { fontSize: 15, color: '#333', fontWeight: '400' },

  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 20,      
    paddingTop: 10,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    zIndex: 999,
    elevation: 999,
  },
  tabItem: { alignItems: 'center', gap: 2 },
  tabText: { fontSize: 11, color: '#000' }
});