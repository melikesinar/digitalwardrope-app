import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';

// HomeScreen'deki listeyle aynı, doğru dosya yolları:
const BASICS = [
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
  { id: '13', name: 'Siyah Topuklu', image: require('../../../assets/kiyafetler/ayakkabi/siyahtopuklu.png') },
  { id: '14', name: 'Çizme', image: require('../../../assets/kiyafetler/ayakkabi/cizme.png') },
  { id: '15', name: 'Atkı', image: require('../../../assets/kiyafetler/aksesuar/atki.png') },
  { id: '16', name: 'Cüzdan', image: require('../../../assets/kiyafetler/aksesuar/cuzdan.png') },
  { id: '17', name: 'Gözlük', image: require('../../../assets/kiyafetler/aksesuar/gozluk.png') },
  { id: '18', name: 'Kemer', image: require('../../../assets/kiyafetler/aksesuar/kemer.png') },
  { id: '19', name: 'Saat', image: require('../../../assets/kiyafetler/aksesuar/saat.png') },
  { id: '20', name: 'Siyah Çanta', image: require('../../../assets/kiyafetler/aksesuar/siyahcanta.png') },
  { id: '21', name: 'Zincir Kolye', image: require('../../../assets/kiyafetler/aksesuar/zincirkolye.png') },
];

export default function AddFromBasicsModal({ visible, onClose, onSelect }) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Basics’ten Ekle</Text>

          <FlatList
            data={BASICS}
            numColumns={3} // Ekrana daha fazla sığması için 3 sütun yaptım
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => onSelect(item)}
              >
                <Image source={item.image} style={styles.image} />
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />

          <TouchableOpacity style={styles.close} onPress={onClose}>
            <Text style={styles.closeText}>Kapat</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%', // Biraz daha yükselttim
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    margin: 5,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    height: 120, // Sabit yükseklik
    borderWidth: 1,
    borderColor: '#eee',
  },
  image: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  itemName: {
    fontSize: 10,
    color: '#555',
    textAlign: 'center',
  },
  close: {
    alignSelf: 'center',
    marginTop: 15,
    padding: 10,
    backgroundColor: '#eee',
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
  },
  closeText: {
    fontWeight: '600',
    color: '#333',
  }
});