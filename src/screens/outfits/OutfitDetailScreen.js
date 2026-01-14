import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useOutfits } from "../../context/OutfitContext";

const { height: SCREEN_H } = Dimensions.get("window");

function OutfitCanvasPreview({ outfit, style }) {
  const [box, setBox] = useState({ width: 1, height: 1 });

  const savedW = outfit?.canvas?.width ?? 1;
  const savedH = outfit?.canvas?.height ?? 1;

  const fitScale = Math.min(box.width / savedW, box.height / savedH);

  // ✅ Ölçek merkezden yapıldığı için üst-sol kayıyor. Bunu geri alıyoruz:
  const fixX = -((savedW * (1 - fitScale)) / 2);
  const fixY = -((savedH * (1 - fitScale)) / 2);

  return (
    <View
      style={[styles.previewBox, style]}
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

export default function OutfitDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { outfitId } = route.params || {};
  const { outfits, updateOutfit } = useOutfits();

  const outfit = useMemo(
    () => outfits.find((o) => o.id === outfitId),
    [outfits, outfitId]
  );

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (outfit) {
      setName(outfit.name ?? "");
      setDesc(outfit.description ?? "");
    }
  }, [outfit?.id]);

  if (!outfit) return null;

  const handleSave = () => {
    updateOutfit(outfit.id, { name, description: desc });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {outfit.name?.trim() ? outfit.name : "Kombin Detayı"}
        </Text>

        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveText}>Kaydet</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <OutfitCanvasPreview
          outfit={outfit}
          style={{ height: SCREEN_H * 0.45, marginTop: 16 }}
        />

        <View style={styles.formBox}>
          <Text style={styles.label}>Kombin İsmi</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Örn: Okul kombini"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />

          <Text style={[styles.label, { marginTop: 12 }]}>Açıklama</Text>
          <TextInput
            value={desc}
            onChangeText={setDesc}
            placeholder="Örn: Siyah pantolon + beyaz tişört"
            placeholderTextColor="#9CA3AF"
            style={[styles.input, styles.textarea]}
            multiline
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  headerTitle: { fontSize: 16, fontWeight: "900", color: "#111" },
  saveText: { color: "#6A1B9A", fontWeight: "900" },

  previewBox: {
    marginHorizontal: 16,
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    overflow: "hidden",
  },

  formBox: {
    marginTop: 16,
    marginHorizontal: 16,
    padding: 14,
    backgroundColor: "#F3F4F6",
    borderRadius: 18,
  },
  label: { fontSize: 12, fontWeight: "900", color: "#444" },
  input: {
    marginTop: 8,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontWeight: "700",
    color: "#111",
  },
  textarea: { minHeight: 90, textAlignVertical: "top" },
});
