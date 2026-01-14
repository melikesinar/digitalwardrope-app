import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useWardrobe } from '../../context/WardrobeContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function WishListScreen() {
  const navigation = useNavigation();
  const { wishlist, addToWardrobe } = useWardrobe();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>İstek Listesi</Text>
        <View style={{width: 24}}/>
      </View>

      <FlatList
        data={wishlist}
        numColumns={2}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => addToWardrobe(item, item.category)}
            >
              <Text style={styles.btnText}>Dolaba Taşı +</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15 },
  title: { fontSize: 20, fontWeight: 'bold' },
  card: { flex: 1, margin: 8, backgroundColor: '#f9f9f9', borderRadius: 12, alignItems: 'center', padding: 10, borderWidth: 1, borderColor: '#eee' },
  image: { width: 90, height: 90, resizeMode: 'contain', marginBottom: 10 },
  name: { fontSize: 14, fontWeight: '600', marginBottom: 10, color: '#444' },
  addButton: { backgroundColor: '#6A1B9A', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});