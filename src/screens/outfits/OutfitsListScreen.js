import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useOutfits } from "../../context/OutfitContext";

const { width } = Dimensions.get("window");
const CARD_SIZE = (width - 48) / 2;

function OutfitMiniCanvas({ outfit }) {
  const [box, setBox] = useState({ width: 1, height: 1 });

  const savedW = outfit?.canvas?.width ?? 1;
  const savedH = outfit?.canvas?.height ?? 1;

  const fitScale = Math.min(box.width / savedW, box.height / savedH);
  const fixX = -((savedW * (1 - fitScale)) / 2);
  const fixY = -((savedH * (1 - fitScale)) / 2);

  return (
    <View
      style={styles.previewArea}
      onLayout={(e) => setBox(e.nativeEvent.layout)}
    >
      <View
        style={{
          width: savedW,
          height: savedH,
          transform: [{ translateX: fixX }, { translateY: fixY }, { scale: fitScale }],
        }}
      >
        {(outfit.items || []).map((it, idx) => (
          <Image
            key={it.uid || `${it.id}-${idx}`}
            source={it.image}
            style={{
              position: "absolute",
              width: 110,
              height: 110,
              resizeMode: "contain",
              transform: [
                { translateX: it.x ?? 0 },
                { translateY: it.y ?? 0 },
                { scale: it.scale ?? 1 },
              ],
            }}
          />
        ))}
      </View>
    </View>
  );
}

export default function OutfitsListScreen() {
  const navigation = useNavigation();
  const { outfits } = useOutfits();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kombinler</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={outfits}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("OutfitDetail", { outfitId: item.id })}
            activeOpacity={0.9}
          >
            <OutfitMiniCanvas outfit={item} />
            <Text style={styles.cardTitle}>
              {item.name?.trim() ? item.name : `Kombin ${index + 1}`}
            </Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("CreateOutfit")}
        activeOpacity={0.9}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  headerTitle: { fontSize: 18, fontWeight: "900" },

  list: { padding: 16, paddingBottom: 110 },
  card: { width: CARD_SIZE, marginBottom: 16 },

  previewArea: {
    width: "100%",
    height: CARD_SIZE,
    backgroundColor: "#F3F4F6",
    borderRadius: 18,
    overflow: "hidden",
  },

  cardTitle: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
  },

  fab: {
    position: "absolute",
    right: 18,
    bottom: 40,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#6A1B9A",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    zIndex: 999,
  },
});
