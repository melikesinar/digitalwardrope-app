import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
  FlatList,
  Image,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useOutfits } from "../../context/OutfitContext";

const { width } = Dimensions.get("window");

const WEEKDAYS_TR = ["Pzt", "Sal", "Çrş", "Prş", "Cum", "Cmt", "Pzr"];

// --- YARDIMCI TARİH FONKSİYONLARI ---
function pad2(n) {
  return String(n).padStart(2, "0");
}
function toDateString(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function mondayIndex(jsDay) {
  return (jsDay + 6) % 7;
}
function monthNameTR(m) {
  return [
    "Ocak","Şubat","Mart","Nisan","Mayıs","Haziran",
    "Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"
  ][m];
}

export default function CalendarScreen() {
  const navigation = useNavigation();

  // Context'ten gelen veriler
  const { outfits, assignments, assignOutfitToDate } = useOutfits();

  const [tab, setTab] = useState("monthly"); // "daily" | "monthly"
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(toDateString(new Date()));
  const [pickerOpen, setPickerOpen] = useState(false);

  const selectedOutfitId = assignments ? assignments[selectedDate] : null;

  const selectedOutfit = useMemo(
    () => outfits.find((o) => o.id === selectedOutfitId),
    [outfits, selectedOutfitId]
  );

  const monthGrid = useMemo(() => {
    const y = currentMonth.getFullYear();
    const m = currentMonth.getMonth();

    const first = new Date(y, m, 1);
    const startOffset = mondayIndex(first.getDay());
    const daysInMonth = new Date(y, m + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(y, m, d));
    while (cells.length % 7 !== 0) cells.push(null);

    const weeks = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
    return weeks;
  }, [currentMonth]);

  const openPicker = () => setPickerOpen(true);

  const pickOutfit = (outfitId) => {
    if (!assignOutfitToDate) return;
    assignOutfitToDate(selectedDate, outfitId);
    setPickerOpen(false);
  };

  // ✅ TEK DOĞRU PREVIEW (CreateOutfit/List/Detail ile aynı mantık)
  const renderOutfitPreview = (outfit, boxW, boxH) => {
    if (!outfit?.items?.length) return null;

    const savedW = outfit?.canvas?.width ?? 1;
    const savedH = outfit?.canvas?.height ?? 1;

    const fitScale = Math.min(boxW / savedW, boxH / savedH);

    // ✅ Ölçek merkezden yapıldığı için kaymayı düzelt (top-left anchor gibi)
    const fixX = -((savedW * (1 - fitScale)) / 2);
    const fixY = -((savedH * (1 - fitScale)) / 2);

    return (
      <View style={{ width: boxW, height: boxH, overflow: "hidden" }}>
        <View
          style={{
            width: savedW,
            height: savedH,
            transform: [
              { translateX: fixX },
              { translateY: fixY },
              { scale: fitScale },
            ],
          }}
        >
          {(outfit.items || []).map((piece, i) => (
            <Image
              key={piece.uid || `${piece.id}-${i}`}
              source={piece.image}
              style={{
                position: "absolute",
                width: 110,
                height: 110,
                resizeMode: "contain",
                transform: [
                  { translateX: piece.x ?? 0 },
                  { translateY: piece.y ?? 0 },
                  { scale: piece.scale ?? 1 },
                ],
              }}
            />
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Takvim</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* SEKME GEÇİŞLERİ */}
      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setTab("daily")} style={styles.tabBtn}>
          <Text style={[styles.tabText, tab === "daily" && styles.tabTextActive]}>
            Günlük
          </Text>
          {tab === "daily" && <View style={styles.tabLine} />}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTab("monthly")} style={styles.tabBtn}>
          <Text style={[styles.tabText, tab === "monthly" && styles.tabTextActive]}>
            Aylık
          </Text>
          {tab === "monthly" && <View style={styles.tabLine} />}
        </TouchableOpacity>
      </View>

      {/* --- GÜNLÜK --- */}
      {tab === "daily" ? (
        <View style={styles.dailyWrap}>
          <Text style={styles.dayTitle}>Seçili Tarih: {selectedDate}</Text>

          <View style={styles.dailyCard}>
            {selectedOutfit ? (
              <>
                {/* ✅ Preview’a tıklayınca detail */}
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() =>
                    navigation.navigate("OutfitDetail", { outfitId: selectedOutfit.id })
                  }
                  style={styles.dailyPreview}
                >
                  {renderOutfitPreview(selectedOutfit, 200, 200)}
                </TouchableOpacity>

                <Text style={styles.dailyName}>
                  {selectedOutfit.name?.trim() ? selectedOutfit.name : "Kombinim"}
                </Text>

                <TouchableOpacity
                  style={[styles.addBtn, { marginTop: 10, backgroundColor: "#eee" }]}
                  onPress={openPicker}
                >
                  <Text style={styles.addBtnText}>Değiştir</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.emptyDaily}>Bugün için plan yok.</Text>
                <TouchableOpacity
                  style={[styles.addBtn, { marginTop: 20 }]}
                  onPress={openPicker}
                >
                  <Ionicons name="add" size={20} color="#111" />
                  <Text style={styles.addBtnText}>Kombin Ekle</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      ) : (
        /* --- AYLIK --- */
        <View style={styles.monthWrap}>
          <View style={styles.monthHeader}>
            <TouchableOpacity
              onPress={() => {
                const d = new Date(currentMonth);
                d.setMonth(d.getMonth() - 1);
                setCurrentMonth(d);
              }}
              style={styles.monthArrow}
            >
              <Ionicons name="chevron-back" size={22} color="#111" />
            </TouchableOpacity>

            <Text style={styles.monthTitle}>
              {monthNameTR(currentMonth.getMonth())} {currentMonth.getFullYear()}
            </Text>

            <TouchableOpacity
              onPress={() => {
                const d = new Date(currentMonth);
                d.setMonth(d.getMonth() + 1);
                setCurrentMonth(d);
              }}
              style={styles.monthArrow}
            >
              <Ionicons name="chevron-forward" size={22} color="#111" />
            </TouchableOpacity>
          </View>

          <View style={styles.weekRow}>
            {WEEKDAYS_TR.map((w) => (
              <Text key={w} style={styles.weekDay}>{w}</Text>
            ))}
          </View>

          <View style={styles.grid}>
            {monthGrid.map((week, wi) => (
              <View key={wi} style={styles.week}>
                {week.map((dateObj, di) => {
                  if (!dateObj) return <View key={di} style={styles.cell} />;

                  const ds = toDateString(dateObj);
                  const isSelected = ds === selectedDate;

                  const assignedId = assignments?.[ds];
                  const outfit = outfits.find((o) => o.id === assignedId);

                  return (
                    <TouchableOpacity
                      key={di}
                      style={[styles.cell, isSelected && styles.cellSelected]}
                      onPress={() => setSelectedDate(ds)}
                      onLongPress={() => {
                        setSelectedDate(ds);
                        openPicker();
                      }}
                      activeOpacity={0.9}
                    >
                      <Text style={[styles.cellNum, isSelected && styles.cellNumSelected]}>
                        {dateObj.getDate()}
                      </Text>

                      {/* ✅ Mini preview’a tıklayınca detail */}
                      {outfit ? (
                        <TouchableOpacity
                          activeOpacity={0.9}
                          onPress={() =>
                            navigation.navigate("OutfitDetail", { outfitId: outfit.id })
                          }
                          style={styles.miniWrap}
                        >
                          {renderOutfitPreview(outfit, 28, 28)}
                        </TouchableOpacity>
                      ) : null}
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>

          <Text style={{ textAlign: "center", marginTop: 10, color: "#888", fontSize: 12 }}>
            *Bir güne uzun basarak hızlıca kombin ekleyebilirsin.
          </Text>
        </View>
      )}

      {/* --- KOMBİN SEÇME MODALI --- */}
      <Modal visible={pickerOpen} transparent animationType="slide">
        <Pressable style={styles.backdrop} onPress={() => setPickerOpen(false)} />
        <View style={styles.modal}>
          <View style={styles.modalHandle} />
          <Text style={styles.modalTitle}>Kombin Seç</Text>
          <Text style={styles.modalSub}>{selectedDate} için plan yapıyorsun.</Text>

          {outfits.length === 0 ? (
            <View style={{ paddingVertical: 20, alignItems: "center" }}>
              <Text style={styles.noOutfit}>Henüz kayıtlı kombinin yok.</Text>
              <Text style={{ color: "#999", fontSize: 12, marginTop: 5 }}>
                Önce "Kombin Oluştur" ekranından kombin yapmalısın.
              </Text>
            </View>
          ) : (
            <FlatList
              data={outfits}
              keyExtractor={(o) => o.id}
              contentContainerStyle={{ paddingBottom: 20 }}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.row} onPress={() => pickOutfit(item.id)}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                    <View style={styles.rowThumb}>
                      {renderOutfitPreview(item, 44, 44)}
                    </View>
                    <View>
                      <Text style={styles.rowTitle}>
                        {item.name?.trim() ? item.name : "İsimsiz Kombin"}
                      </Text>
                      <Text style={{ fontSize: 10, color: "#888" }}>
                        {new Date(item.createdAt || Date.now()).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="add-circle" size={24} color="#6A1B9A" />
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      </Modal>
    </View>
  );
}

const CELL = Math.floor((width - 32) / 7);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: { width: 40, height: 40, justifyContent: "center" },
  headerTitle: { fontSize: 20, fontWeight: "bold" },

  tabs: { flexDirection: "row", gap: 0, paddingHorizontal: 16, marginBottom: 10 },
  tabBtn: { paddingVertical: 10, flex: 1, alignItems: "center" },
  tabText: { fontSize: 15, color: "#999", fontWeight: "600" },
  tabTextActive: { color: "#6A1B9A" },
  tabLine: { height: 2, width: "60%", backgroundColor: "#6A1B9A", marginTop: 4, borderRadius: 2 },

  // Daily
  dailyWrap: { flex: 1, paddingHorizontal: 16, paddingTop: 10 },
  dayTitle: { fontSize: 16, fontWeight: "600", color: "#666", marginBottom: 15, textAlign: "center" },
  dailyCard: {
    flex: 0.8,
    borderRadius: 24,
    backgroundColor: "#F9FAFB",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },
  emptyDaily: { color: "#999", fontWeight: "500", marginBottom: 10 },

  dailyPreview: {
    width: 200,
    height: 200,
    borderRadius: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  dailyName: { fontSize: 18, fontWeight: "bold", color: "#333" },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F3D5FF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  addBtnText: { fontWeight: "700", color: "#4A0E78" },

  // Monthly
  monthWrap: { flex: 1, paddingHorizontal: 16, paddingTop: 6 },
  monthHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 15 },
  monthTitle: { fontSize: 16, fontWeight: "bold", color: "#333" },
  monthArrow: { padding: 8, backgroundColor: "#f5f5f5", borderRadius: 8 },

  weekRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  weekDay: { width: CELL, textAlign: "center", color: "#888", fontWeight: "600", fontSize: 12 },

  grid: { borderWidth: 0 },
  week: { flexDirection: "row", marginBottom: 2 },

  cell: {
    width: CELL,
    height: CELL * 1.3,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    borderRadius: 8,
    marginRight: 2,
    alignItems: "center",
    paddingTop: 4,
    backgroundColor: "#fff",
  },
  cellSelected: { borderColor: "#6A1B9A", borderWidth: 1.5, backgroundColor: "#F3D5FF20" },
  cellNum: { fontWeight: "600", color: "#333", fontSize: 12 },
  cellNumSelected: { color: "#6A1B9A", fontWeight: "bold" },

  miniWrap: {
    marginTop: 4,
    width: "80%",
    height: "60%",
    borderRadius: 6,
    backgroundColor: "#f9f9f9",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  // Modal
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)" },
  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: "60%",
    marginTop: "auto",
  },
  modalHandle: { width: 40, height: 4, backgroundColor: "#eee", alignSelf: "center", marginBottom: 15, borderRadius: 2 },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#333" },
  modalSub: { color: "#888", marginBottom: 20, fontWeight: "500" },

  noOutfit: { textAlign: "center", color: "#999", fontWeight: "500" },

  row: {
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  rowThumb: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#f9f9f9",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#eee",
  },
  rowTitle: { fontWeight: "700", color: "#333", fontSize: 15 },
});
