import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useWardrobe } from '../../context/WardrobeContext';

const { width } = Dimensions.get('window');

export default function WardrobeListScreen() {
  const navigation = useNavigation();
  // Dolaba eklenen tüm ürünleri çekiyoruz (Kategori ayrımı yapmadan)
  const { wardrobe } = useWardrobe(); 

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} />
      </View>
      <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dolabım</Text>
        <View style={{width: 24}} /> 
      </View>

      {/* İÇERİK */}
      {wardrobe.length === 0 ? (
        // DOLAP BOŞSA
        <View style={styles.emptyContainer}>
          <Ionicons name="shirt-outline" size={60} color="#ddd" />
          <Text style={styles.emptyText}>Dolabın henüz boş.</Text>
          <Text style={styles.subText}>Basics mağazasından kıyafet ekleyebilirsin.</Text>
          
          <TouchableOpacity 
            style={styles.goButton}
            onPress={() => navigation.navigate('Basics')}
          >
            <Text style={styles.goButtonText}>Mağazaya Git</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // DOLAP DOLUYSA (DÜZ LİSTE)
        <FlatList
          data={wardrobe}
          renderItem={renderItem}
          keyExtractor={(item, index) => item.id + index} // Unique key
          numColumns={3} // Yan yana 3 tane
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 40 },
  
  // Header
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingBottom: 15, 
    borderBottomWidth: 1, 
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },

  // Liste Alanı
  listContent: { padding: 10, paddingTop: 20 },
  
  // Kart Tasarımı
  card: {
    flex: 1,
    margin: 5,
    alignItems: 'center',
    marginBottom: 20,
    maxWidth: (width / 3) - 15, // Ekrana 3 tane sığdır
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1, // Kare olsun
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 8,
  },
  image: { width: '80%', height: '80%', resizeMode: 'contain' },
  itemName: { fontSize: 12, color: '#555', textAlign: 'center' },

  // Boş Durum
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#333', marginTop: 15 },
  subText: { fontSize: 14, color: '#888', marginTop: 5, textAlign: 'center', marginBottom: 20 },
  goButton: {
    backgroundColor: '#333',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  goButtonText: { color: '#fff', fontWeight: 'bold' }
}); 