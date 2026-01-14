import React, { useMemo, useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  PanResponder,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useWardrobe } from "../../context/WardrobeContext";
import { useOutfits } from "../../context/OutfitContext";

const { height } = Dimensions.get("window");

// ✅ SÜRÜKLENEBİLİR + BÜYÜT/KÜÇÜLT PARÇA (KAYMA YOK)
const DraggableItem = ({ item, onRemove, onUpdatePos, onScale }) => {
  // pan her zaman "absolute" konumu tutsun
  const pan = useRef(new Animated.ValueXY({ x: item.x ?? 0, y: item.y ?? 0 }))
    .current;

  // state değişince pan’i de senkronla (kayma/atlama olmasın)
  useEffect(() => {
    pan.setValue({ x: item.x ?? 0, y: item.y ?? 0 });
  }, [item.x, item.y]);

  // drag başlarken başlangıç konumunu hatırla
  const startPosRef = useRef({ x: item.x ?? 0, y: item.y ?? 0 });

  const panResponder = useRef(
    PanResponder.create({
      // +/− butonları tıklanabilsin diye ilk dokunuşta pan başlatma
      onStartShouldSetPanResponder: () => false,
      // parmak hareket edince sürükleme başlasın
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 2 || Math.abs(g.dy) > 2,

      onPanResponderGrant: () => {
        // ✅ drag başlangıcında o anki state’i kaydet
        startPosRef.current = { x: item.x ?? 0, y: item.y ?? 0 };
      },

      onPanResponderMove: (_, g) => {
        // ✅ move sırasında sadece önizleme: start + delta
        pan.setValue({
          x: startPosRef.current.x + g.dx,
          y: startPosRef.current.y + g.dy,
        });
      },

      onPanResponderRelease: (_, g) => {
        // ✅ bırakınca gerçek konumu hesapla ve state’e yaz
        const newX = startPosRef.current.x + g.dx;
        const newY = startPosRef.current.y + g.dy;

        // pan zaten orada, bir daha setlemek sorun değil:
        pan.setValue({ x: newX, y: newY });

        // ✅ en kritik kısım: KALICILIK state’ten geliyor
        onUpdatePos(item.uniqueId, newX, newY);
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={{
        position: "absolute",
        transform: pan.getTranslateTransform(),
        zIndex: 10,
      }}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onLongPress={() => onRemove(item.uniqueId)}
      >
        <Image
          source={item.image}
          style={{
            width: 110,
            height: 110,
            resizeMode: "contain",
            transform: [{ scale: item.scale ?? 1 }],
          }}
        />
      </TouchableOpacity>

      {/* + / − */}
      <View style={styles.scaleBox} pointerEvents="box-none">
        <TouchableOpacity
          style={styles.scaleBtn}
          onPress={() => onScale(item.uniqueId, -0.1)}
          activeOpacity={0.85}
        >
          <Text style={styles.scaleTxt}>−</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.scaleBtn}
          onPress={() => onScale(item.uniqueId, +0.1)}
          activeOpacity={0.85}
        >
          <Text style={styles.scaleTxt}>+</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

export default function CreateOutfitScreen() {
  const navigation = useNavigation();
  const { wardrobe } = useWardrobe();
  const { addOutfit } = useOutfits();

  const [addedItems, setAddedItems] = useState([]);
  const [canvasSize, setCanvasSize] = useState({ width: 1, height: 1 });

  const categorizedWardrobe = useMemo(() => {
    return {
      dis_giyim: wardrobe.filter((i) => i.category === "dis_giyim"),
      ustler: wardrobe.filter((i) => i.category === "ustler"),
      altlar: wardrobe.filter((i) => i.category === "altlar"),
      elbise: wardrobe.filter((i) => i.category === "elbise"),
      ayakkabi: wardrobe.filter((i) => i.category === "ayakkabi"),
      aksesuar: wardrobe.filter((i) => i.category === "aksesuar"),
    };
  }, [wardrobe]);

  const handleAddItem = (item) => {
    const uid = Date.now().toString() + Math.random().toString(16).slice(2);

    const newItem = {
      ...item,
      uniqueId: uid,
      // ✅ başlangıç konumu (negatif vermeyelim, daha stabil)
      x: 40 + Math.random() * 80,
      y: 40 + Math.random() * 80,
      scale: 1,
    };

    setAddedItems((prev) => [...prev, newItem]);
  };

  const handleRemoveItem = (uniqueId) => {
    setAddedItems((items) => items.filter((i) => i.uniqueId !== uniqueId));
  };

  // ✅ konum state’te tutuluyor -> kaydetme & tekrar açınca aynı kalır
  const updateItemPos = (uniqueId, x, y) => {
    setAddedItems((prev) =>
      prev.map((it) => (it.uniqueId === uniqueId ? { ...it, x, y } : it))
    );
  };

  const handleScaleItem = (uniqueId, delta) => {
    setAddedItems((prev) =>
      prev.map((it) => {
        if (it.uniqueId !== uniqueId) return it;
        const next = Math.max(0.5, Math.min(2.2, (it.scale ?? 1) + delta));
        return { ...it, scale: next };
      })
    );
  };

  const handleSaveOutfit = () => {
    if (addedItems.length === 0) return;

    const newOutfit = {
      id: Date.now().toString(),
      name: "",
      description: "",
      canvas: { width: canvasSize.width, height: canvasSize.height },
      items: addedItems.map((item) => ({
        uid: item.uniqueId,
        id: item.id,
        image: item.image,
        category: item.category,
        x: item.x ?? 0,
        y: item.y ?? 0,
        scale: item.scale ?? 1,
      })),
      createdAt: new Date(),
    };

    addOutfit(newOutfit);
    setAddedItems([]);
    navigation.goBack();
  };

  const renderCategory = (title, data) => {
    if (!data || data.length === 0) return null;
    return (
      <View style={styles.categoryContainer}>
        <Text style={styles.categoryTitle}>{title}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {data.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.thumbCard}
              onPress={() => handleAddItem(item)}
              activeOpacity={0.85}
            >
              <Image source={item.image} style={styles.thumbImage} />
              <Ionicons
                name="add-circle"
                size={20}
                color="#6A1B9A"
                style={styles.addIcon}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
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

        <Text style={styles.headerTitle}>Kombin Oluştur</Text>

        <TouchableOpacity onPress={handleSaveOutfit}>
          <Text style={{ color: "#6A1B9A", fontWeight: "900" }}>Kaydet</Text>
        </TouchableOpacity>
      </View>

      {/* CANVAS */}
      <View
        style={styles.canvasContainer}
        onLayout={(e) => setCanvasSize(e.nativeEvent.layout)}
      >
        <Text style={styles.canvasHint}>
          {addedItems.length === 0 ? "Aşağıdan parça seç ve buraya yerleştir." : ""}
        </Text>

        {addedItems.map((item) => (
          <DraggableItem
            key={item.uniqueId}
            item={item}
            onRemove={handleRemoveItem}
            onUpdatePos={updateItemPos}
            onScale={handleScaleItem}
          />
        ))}
      </View>

      {/* SEÇİM LİSTESİ */}
      <ScrollView style={styles.selectionArea} contentContainerStyle={{ paddingBottom: 40 }}>
        {wardrobe.length === 0 ? (
          <View style={{ padding: 20, alignItems: "center", marginTop: 20 }}>
            <Text style={{ color: "#888", textAlign: "center", marginBottom: 10 }}>
              Dolabın şuan boş.
            </Text>
            <Text style={{ color: "#555", textAlign: "center" }}>
              Basics ekranından kıyafet ekleyerek başla.
            </Text>
          </View>
        ) : (
          <>
            {renderCategory("Dış Giyim", categorizedWardrobe.dis_giyim)}
            {renderCategory("Üst Giyim", categorizedWardrobe.ustler)}
            {renderCategory("Alt Giyim", categorizedWardrobe.altlar)}
            {renderCategory("Elbiseler", categorizedWardrobe.elbise)}
            {renderCategory("Ayakkabılar", categorizedWardrobe.ayakkabi)}
            {renderCategory("Aksesuarlar", categorizedWardrobe.aksesuar)}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },

  canvasContainer: {
    height: height * 0.45,
    backgroundColor: "#f8f9fa",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    overflow: "hidden",
  },
  canvasHint: { color: "#ccc", position: "absolute", alignSelf: "center", top: 12 },

  selectionArea: { flex: 1, backgroundColor: "#fff" },
  categoryContainer: { marginTop: 15, paddingLeft: 15 },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
    marginBottom: 5,
    textTransform: "uppercase",
  },
  thumbCard: {
    width: 70,
    height: 70,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },
  thumbImage: { width: 50, height: 50, resizeMode: "contain" },
  addIcon: { position: "absolute", bottom: 2, right: 2 },

  scaleBox: {
    position: "absolute",
    top: -8,
    right: -8,
    flexDirection: "row",
    gap: 6,
    zIndex: 50,
  },
  scaleBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 2,
  },
  scaleTxt: { fontSize: 18, fontWeight: "900", color: "#111", marginTop: -1 },
});
