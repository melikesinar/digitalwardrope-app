import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const OutfitContext = createContext();

export const OutfitProvider = ({ children }) => {
  const [outfits, setOutfits] = useState([]);
  
  // Takvim atamaları: { "2026-01-09": "outfitId" }
  const [assignments, setAssignments] = useState({});

  // 1. UYGULAMA AÇILINCA VERİLERİ YÜKLE
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Kombinleri Yükle
      const storedOutfits = await AsyncStorage.getItem("@outfits_data");
      if (storedOutfits) setOutfits(JSON.parse(storedOutfits));

      // Takvim Atamalarını Yükle
      const storedAssignments = await AsyncStorage.getItem("@assignments_data");
      if (storedAssignments) setAssignments(JSON.parse(storedAssignments));
      
    } catch (e) {
      console.error("OutfitContext veri yükleme hatası:", e);
    }
  };

  // 2. KOMBİN EKLEME VE KAYDETME
  const addOutfit = async (outfit) => {
    console.log("ADD OUTFIT ÇAĞRILDI:", outfit);
    
    // Yeni listeyi oluştur
    const newOutfits = [...outfits, outfit];
    setOutfits(newOutfits); // State güncelle (ekranda görünsün)
    
    // Hafızaya kaydet
    await AsyncStorage.setItem("@outfits_data", JSON.stringify(newOutfits));
  };

  // 3. KOMBİN GÜNCELLEME VE KAYDETME
  const updateOutfit = async (id, patch) => {
    const newOutfits = outfits.map((o) => (o.id === id ? { ...o, ...patch } : o));
    setOutfits(newOutfits);
    
    await AsyncStorage.setItem("@outfits_data", JSON.stringify(newOutfits));
  };

  // 4. TAKVİME ATAMA VE KAYDETME
  const assignOutfitToDate = async (dateString, outfitId) => {
    // Mevcut atamaların üzerine yenisini ekle
    const newAssignments = { ...assignments, [dateString]: outfitId };
    setAssignments(newAssignments);

    await AsyncStorage.setItem("@assignments_data", JSON.stringify(newAssignments));
  };

  return (
    <OutfitContext.Provider
      value={{
        outfits,
        addOutfit,
        updateOutfit,
        assignments,
        assignOutfitToDate,
      }}
    >
      {children}
    </OutfitContext.Provider>
  );
};

export const useOutfits = () => useContext(OutfitContext);