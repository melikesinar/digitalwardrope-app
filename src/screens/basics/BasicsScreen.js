import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useWardrobe } from '../../context/WardrobeContext';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

export default function BasicsScreen() {
  const navigation = useNavigation();
  const { basicsCatalog, addToWardrobe } = useWardrobe();
  const [expandedCategory, setExpandedCategory] = useState(null);

  const toggleCategory = (catName) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedCategory(expandedCategory === catName ? null : catName);
  };

  const categoryTitles = {
    dis_giyim: "Dış Giyim",
    ustler: "Üst Giyim",
    altlar: "Alt Giyim",
    elbise: "Elbiseler",
    ayakkabi: "Ayakkabılar",
    aksesuar: "Aksesuarlar"
  };

  const renderCategory = (key) => {
    const items = basicsCatalog[key];
    const isOpen = expandedCategory === key;

    return (
      <View key={key} style={styles.categoryContainer}>
        <TouchableOpacity 
          style={styles.categoryHeader} 
          onPress={() => toggleCategory(key)}
          activeOpacity={0.8}
        >
          <Text style={styles.categoryTitle}>{categoryTitles[key]}</Text>
          <Ionicons name={isOpen ? "chevron-up" : "chevron-down"} size={20} color="#555" />
        </TouchableOpacity>

        {isOpen && (
          <View style={styles.itemsGrid}>
            {items.map((item) => (
              <View key={item.id} style={styles.itemCard}>
                <Image source={item.image} style={styles.itemImage} />
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                
                {/* EKLE BUTONU */}
                <TouchableOpacity 
                  style={styles.addButton}
                  onPress={() => addToWardrobe(item, key)}
                >
                  <Text style={styles.addText}>Ekle +</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Basics Mağaza</Text>
        <View style={{width: 24}} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.subtitle}>Dolabına eklemek istediğin parçaları seç.</Text>
        {/* Kategorileri Listele */}
        {Object.keys(basicsCatalog).map(key => renderCategory(key))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderColor: '#eee' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  subtitle: { textAlign: 'center', color: '#888', marginVertical: 15 },
  
  categoryContainer: { marginHorizontal: 15, marginTop: 10, backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#eee', overflow: 'hidden' },
  categoryHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#fff' },
  categoryTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  
  itemsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 10, backgroundColor: '#f9f9f9', borderTopWidth: 1, borderTopColor: '#eee' },
  itemCard: { width: '31%', margin: '1%', backgroundColor: '#fff', borderRadius: 8, padding: 8, alignItems: 'center', borderWidth: 1, borderColor: '#eee' },
  itemImage: { width: 60, height: 60, resizeMode: 'contain', marginBottom: 5 },
  itemName: { fontSize: 10, color: '#444', marginBottom: 8, textAlign: 'center' },
  
  addButton: { backgroundColor: '#333', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 12 },
  addText: { color: '#fff', fontSize: 10, fontWeight: 'bold' }
});