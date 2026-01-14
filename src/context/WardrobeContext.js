import React, { createContext, useState, useContext, useEffect } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WardrobeContext = createContext();

// --- 1. AVATAR LİSTESİ ---
export const AVATAR_LIST = [
  { id: 1, uri: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop' },
  { id: 2, uri: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=200&auto=format&fit=crop' },
  { id: 3, uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop' },
  { id: 4, uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
  { id: 5, uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
  { id: 6, uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop' },
];

// --- 2. VARSAYILAN KULLANICI ---
const INITIAL_USER = {
  name: "Kullanıcı",
  bio: "Stil Günlüğüm",
  isPro: false,
  avatarId: 1
};

// --- 3. İSTEK LİSTESİ ---
const INITIAL_WISHLIST = [
  { id: 'ac2', name: 'Balaklava', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/balaklava.png') },
  { id: 'ac3', name: 'Bandana', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/bandana.png') },
  { id: 'ac11', name: 'Erkek Çanta', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/erkekcanta.png') },
  { id: 'ac14', name: 'Erkek Saat', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/erkeksaat.png') },
  { id: 'ac19', name: 'Gözlük 2', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/gozluk2.png') },
  { id: 'ac24', name: 'Kemer 2', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/kemer2.png') },
  { id: 'ac27', name: 'Kulaklık', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/kulaklik.png') },
  { id: 'ac30', name: 'Şapka', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/sapka.png') },
  { id: 'ac34', name: 'Tozluk', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/tozluk.png') },
  { id: 'ac37', name: 'Yeşil Küpe', category: 'aksesuar', image: require('../../assets/kiyafetler/aksesuar/yesilkupe.png') },
  { id: 'a8', name: 'Gri Etek', category: 'altlar', image: require('../../assets/kiyafetler/altlar/grietek.png') },
  { id: 'a11', name: 'Mavi Jorts', category: 'altlar', image: require('../../assets/kiyafetler/altlar/jortsblue.png') },
  { id: 'a20', name: 'Uzun Etek', category: 'altlar', image: require('../../assets/kiyafetler/altlar/uzunetek.png') },
  { id: 'a12', name: 'Siyah Klasik (E)', category: 'altlar', image: require('../../assets/kiyafetler/altlar/klasikerkeksiyah.png') },
  { id: 'y2', name: 'Babet', category: 'ayakkabi', image: require('../../assets/kiyafetler/ayakkabi/babet.png') },
  { id: 'y9', name: 'Kovboy Çizme', category: 'ayakkabi', image: require('../../assets/kiyafetler/ayakkabi/kovboycizme.png') },
  { id: 'y13', name: 'Terlik', category: 'ayakkabi', image: require('../../assets/kiyafetler/ayakkabi/terlik.png') },
  { id: 'y16', name: 'Ugg', category: 'ayakkabi', image: require('../../assets/kiyafetler/ayakkabi/ugg.png') },
  { id: 'd6', name: 'Kısa Kaban', category: 'dis_giyim', image: require('../../assets/kiyafetler/dis_giyim/kisakaban.png') },
  { id: 'd9', name: 'Kürk', category: 'dis_giyim', image: require('../../assets/kiyafetler/dis_giyim/kurk.png') },
  { id: 'e3', name: 'Çiçekli Elbise', category: 'elbise', image: require('../../assets/kiyafetler/elbise/ciceklielbise.png') },
  { id: 'e6', name: 'Mavi Elbise', category: 'elbise', image: require('../../assets/kiyafetler/elbise/mavielbise.png') },
  { id: 'e9', name: 'Tulum', category: 'elbise', image: require('../../assets/kiyafetler/elbise/tulum.png') },
  { id: 'u6', name: 'Kazak 2', category: 'ustler', image: require('../../assets/kiyafetler/ustler/kazak2.png') },
  { id: 'u15', name: 'Çizgili Üst', category: 'ustler', image: require('../../assets/kiyafetler/ustler/ustcizgili.png') },
  { id: 'u13', name: 'T-Shirt 2', category: 'ustler', image: require('../../assets/kiyafetler/ustler/tshirt2.png') },
  { id: 'u3', name: 'Fit Üst', category: 'ustler', image: require('../../assets/kiyafetler/ustler/fit.png') }
];

// --- 4. BASICS LİSTESİ ---
const BASICS_CATALOG = {
  dis_giyim: [
    { id: 'd1', name: 'Blazer', image: require('../../assets/kiyafetler/dis_giyim/blazer.png') },
    { id: 'd2', name: 'Bomber Ceket', image: require('../../assets/kiyafetler/dis_giyim/bomberceket.png') },
    { id: 'd3', name: 'Deri Ceket', image: require('../../assets/kiyafetler/dis_giyim/dericeket.png') },
    { id: 'd4', name: 'Lacivert Ceket', image: require('../../assets/kiyafetler/dis_giyim/erkeklacivertceket.png') },
    { id: 'd5', name: 'Kaban', image: require('../../assets/kiyafetler/dis_giyim/kaban.png') },
    { id: 'd7', name: 'Kısa Trenç', image: require('../../assets/kiyafetler/dis_giyim/kisatrenc.png') },
    { id: 'd8', name: 'Kot Ceket', image: require('../../assets/kiyafetler/dis_giyim/kotceket.png') },
    { id: 'd10', name: 'Mont', image: require('../../assets/kiyafetler/dis_giyim/mont.png') },
    { id: 'd11', name: 'Trençkot', image: require('../../assets/kiyafetler/dis_giyim/trenckot.png') }
  ],
  ustler: [
    { id: 'u1', name: 'Atlet', image: require('../../assets/kiyafetler/ustler/atlet.png') },
    { id: 'u2', name: 'Çizgili', image: require('../../assets/kiyafetler/ustler/cizgili.png') },
    { id: 'u4', name: 'Gömlek', image: require('../../assets/kiyafetler/ustler/gomlek.png') },
    { id: 'u5', name: 'Kazak', image: require('../../assets/kiyafetler/ustler/kazak.png') },
    { id: 'u7', name: 'Kırmızı Atlet', image: require('../../assets/kiyafetler/ustler/kirmiziatlet.png') },
    { id: 'u8', name: 'Polo', image: require('../../assets/kiyafetler/ustler/polo.png') },
    { id: 'u9', name: 'S-Tshirt', image: require('../../assets/kiyafetler/ustler/stshirt.png') },
    { id: 'u10', name: 'Sweatshirt', image: require('../../assets/kiyafetler/ustler/swet.png') },
    { id: 'u11', name: 'Tops', image: require('../../assets/kiyafetler/ustler/tops.png') },
    { id: 'u12', name: 'T-Shirt', image: require('../../assets/kiyafetler/ustler/tshirt.png') },
    { id: 'u14', name: 'Üst', image: require('../../assets/kiyafetler/ustler/ust.png') },
    { id: 'u16', name: 'W Top', image: require('../../assets/kiyafetler/ustler/wtop.png') }
  ],
  altlar: [
    { id: 'a1', name: 'Siyah Eşofman', image: require('../../assets/kiyafetler/altlar/blackesofman.png') },
    { id: 'a2', name: 'Siyah Jean', image: require('../../assets/kiyafetler/altlar/blackjean.png') },
    { id: 'a3', name: 'Mavi Jean', image: require('../../assets/kiyafetler/altlar/bluejeansman.png') },
    { id: 'a4', name: 'Erkek Şort', image: require('../../assets/kiyafetler/altlar/erkeksort.png') },
    { id: 'a5', name: 'Eşofman', image: require('../../assets/kiyafetler/altlar/esofman.png') },
    { id: 'a6', name: 'Siyah Etek', image: require('../../assets/kiyafetler/altlar/eteksiyah.png') },
    { id: 'a7', name: 'Gri Eşofman', image: require('../../assets/kiyafetler/altlar/griesofmanerkek.png') },
    { id: 'a9', name: 'Gri Şort', image: require('../../assets/kiyafetler/altlar/grisort.png') },
    { id: 'a10', name: 'Siyah Jorts', image: require('../../assets/kiyafetler/altlar/jortsblack.png') },
    { id: 'a13', name: 'Gri Klasik', image: require('../../assets/kiyafetler/altlar/klasikgripant.jpg') },
    { id: 'a14', name: 'Kot Etek', image: require('../../assets/kiyafetler/altlar/kotetek.png') },
    { id: 'a15', name: 'Mavi Pantolon', image: require('../../assets/kiyafetler/altlar/mavipant.png') },
    { id: 'a16', name: 'Siyah Eşofman (E)', image: require('../../assets/kiyafetler/altlar/siyahesofmanerkek.png') },
    { id: 'a17', name: 'Siyah Klasik', image: require('../../assets/kiyafetler/altlar/siyahklasikpant.png') },
    { id: 'a18', name: 'Siyah Kot Etek', image: require('../../assets/kiyafetler/altlar/siyahkotetek.png') },
    { id: 'a19', name: 'Siyah Şort', image: require('../../assets/kiyafetler/altlar/siyahsort.png') }
  ],
  elbise: [
     { id: 'e1', name: 'Beyaz Elbise', image: require('../../assets/kiyafetler/elbise/beyazelbise.png') },
     { id: 'e2', name: 'Bordo Elbise', image: require('../../assets/kiyafetler/elbise/bordoelbise.png') },
     { id: 'e4', name: 'Elbise', image: require('../../assets/kiyafetler/elbise/elbise.png') },
     { id: 'e5', name: 'Kısa Siyah', image: require('../../assets/kiyafetler/elbise/kisasiyah.png') },
     { id: 'e7', name: 'Siyah Elbise', image: require('../../assets/kiyafetler/elbise/siyahelbise.png') },
     { id: 'e8', name: 'Siyah İpli', image: require('../../assets/kiyafetler/elbise/siyahiplielbise.png') }
  ],
  ayakkabi: [
    { id: 'y1', name: 'Airmax', image: require('../../assets/kiyafetler/ayakkabi/airmax.png') },
    { id: 'y3', name: 'Bot', image: require('../../assets/kiyafetler/ayakkabi/bot.png') },
    { id: 'y4', name: 'Campus', image: require('../../assets/kiyafetler/ayakkabi/campus.png') },
    { id: 'y5', name: 'Çizme', image: require('../../assets/kiyafetler/ayakkabi/cizme.png') },
    { id: 'y6', name: 'Converse', image: require('../../assets/kiyafetler/ayakkabi/converse.png') },
    { id: 'y7', name: 'Erkek Bot', image: require('../../assets/kiyafetler/ayakkabi/erkekbot.png') },
    { id: 'y8', name: 'Klasik Ayakkabı', image: require('../../assets/kiyafetler/ayakkabi/klasikayakkabi.png') },
    { id: 'y10', name: 'Panda', image: require('../../assets/kiyafetler/ayakkabi/panda.png') },
    { id: 'y11', name: 'Samba', image: require('../../assets/kiyafetler/ayakkabi/samba.png') },
    { id: 'y12', name: 'Siyah Topuklu', image: require('../../assets/kiyafetler/ayakkabi/siyahtopuklu.png') },
    { id: 'y14', name: 'Topuklu Bot', image: require('../../assets/kiyafetler/ayakkabi/topuklubot.png') },
    { id: 'y15', name: 'Topuklu Terlik', image: require('../../assets/kiyafetler/ayakkabi/topukluterlik.png') },
    { id: 'y17', name: 'Vans', image: require('../../assets/kiyafetler/ayakkabi/vans.png') }
  ],
  aksesuar: [
    { id: 'ac1', name: 'Atkı', image: require('../../assets/kiyafetler/aksesuar/atki.png') },
    { id: 'ac4', name: 'Bere', image: require('../../assets/kiyafetler/aksesuar/bere.png') },
    { id: 'ac5', name: 'Beyaz Küpe', image: require('../../assets/kiyafetler/aksesuar/beyazkupe.png') },
    { id: 'ac6', name: 'Bileklik', image: require('../../assets/kiyafetler/aksesuar/bileklik.png') },
    { id: 'ac7', name: 'Çanta', image: require('../../assets/kiyafetler/aksesuar/canta.png') },
    { id: 'ac8', name: 'Cüzdan', image: require('../../assets/kiyafetler/aksesuar/cuzdan.png') },
    { id: 'ac9', name: 'Eldiven', image: require('../../assets/kiyafetler/aksesuar/eldiven.png') },
    { id: 'ac10', name: 'Erkek Bileklik', image: require('../../assets/kiyafetler/aksesuar/erkekbileklik.png') },
    { id: 'ac12', name: 'Erkek Cüzdan', image: require('../../assets/kiyafetler/aksesuar/erkekcuzdan.png') },
    { id: 'ac13', name: 'Erkek Gözlük', image: require('../../assets/kiyafetler/aksesuar/erkekgozluk.png') },
    { id: 'ac15', name: 'Gold Kolye (J)', image: require('../../assets/kiyafetler/aksesuar/goldkolye.jpg') },
    { id: 'ac16', name: 'Gold Kolye', image: require('../../assets/kiyafetler/aksesuar/goldkolye.png') },
    { id: 'ac17', name: 'Gold Küpe', image: require('../../assets/kiyafetler/aksesuar/goldkupe.png') },
    { id: 'ac18', name: 'Gözlük', image: require('../../assets/kiyafetler/aksesuar/gozluk.png') },
    { id: 'ac20', name: 'Güneş Gözlüğü', image: require('../../assets/kiyafetler/aksesuar/gunesgozlugu.png') },
    { id: 'ac21', name: 'Halka Küpe', image: require('../../assets/kiyafetler/aksesuar/halkakupe.png') },
    { id: 'ac22', name: 'Kahve Çanta', image: require('../../assets/kiyafetler/aksesuar/kahvecanta.png') },
    { id: 'ac23', name: 'Kemer', image: require('../../assets/kiyafetler/aksesuar/kemer.png') },
    { id: 'ac25', name: 'Kolye Kadın', image: require('../../assets/kiyafetler/aksesuar/kolyekadin.png') },
    { id: 'ac26', name: 'Kravat', image: require('../../assets/kiyafetler/aksesuar/kravat.png') },
    { id: 'ac28', name: 'Laptop Çanta', image: require('../../assets/kiyafetler/aksesuar/laptopcanta.png') },
    { id: 'ac29', name: 'Saat', image: require('../../assets/kiyafetler/aksesuar/saat.png') },
    { id: 'ac31', name: 'Siyah Atkı', image: require('../../assets/kiyafetler/aksesuar/siyahatki.png') },
    { id: 'ac32', name: 'Siyah Büyük Çanta', image: require('../../assets/kiyafetler/aksesuar/siyahbuyukcanta.png') },
    { id: 'ac33', name: 'Siyah Çanta', image: require('../../assets/kiyafetler/aksesuar/siyahcanta.png') },
    { id: 'ac36', name: 'Vintage Çanta', image: require('../../assets/kiyafetler/aksesuar/vintagecanta.png') },
    { id: 'ac38', name: 'Zincir Kolye', image: require('../../assets/kiyafetler/aksesuar/zincirkolye.png') }
  ]
};

export const WardrobeProvider = ({ children }) => {
  const [wardrobe, setWardrobe] = useState([]); 
  const [wishlist, setWishlist] = useState(INITIAL_WISHLIST); 
  const [userProfile, setUserProfile] = useState(INITIAL_USER);
  
  // ✅ YENİ: Giriş Durumu Kontrolü
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedWardrobe = await AsyncStorage.getItem('wardrobe');
        if (savedWardrobe) setWardrobe(JSON.parse(savedWardrobe));
        
        const savedWishlist = await AsyncStorage.getItem('wishlist');
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

        const savedProfile = await AsyncStorage.getItem('user_profile');
        if (savedProfile) setUserProfile(JSON.parse(savedProfile));

        // ✅ GİRİŞ KONTROLÜ: Daha önce giriş yapılmış mı?
        const authStatus = await AsyncStorage.getItem('is_authenticated');
        if (authStatus === 'true') {
            setIsAuthenticated(true);
        }

      } catch (error) {
        console.error('Veri yüklenirken hata:', error);
      } finally {
        setIsLoading(false); // Yükleme bitti
      }
    };
    loadData();
  }, []);

  // ✅ GİRİŞ YAP FONKSİYONU
  const loginUser = async (nameInput) => {
    try {
        const updatedProfile = { ...userProfile, name: nameInput };
        setUserProfile(updatedProfile);
        setIsAuthenticated(true); // Kilidi aç
        
        // Hafızaya yaz
        await AsyncStorage.setItem('user_profile', JSON.stringify(updatedProfile));
        await AsyncStorage.setItem('is_authenticated', 'true');
    } catch (e) { console.error(e); }
  };

  // ✅ ÇIKIŞ YAP FONKSİYONU (Güncellendi)
  const logoutUser = async () => {
    try {
      setIsAuthenticated(false); // Kilidi kapat (Login ekranına atar)
      await AsyncStorage.removeItem('is_authenticated');
      // İsteğe bağlı: Profili sıfırlayabilirsin ama dolabı tutuyoruz.
    } catch (e) { console.error("Çıkış hatası:", e); }
  };

  const clearAllData = async () => {
    try {
      await AsyncStorage.clear();
      setWardrobe([]);
      setWishlist(INITIAL_WISHLIST);
      setUserProfile(INITIAL_USER);
      setIsAuthenticated(false);
    } catch (e) { console.error(e); }
  };

  const updateUserProfile = async (newData) => {
    const updatedProfile = { ...userProfile, ...newData };
    setUserProfile(updatedProfile);
    try {
        await AsyncStorage.setItem('user_profile', JSON.stringify(updatedProfile));
        Alert.alert("Başarılı", "Profilin güncellendi! ✅");
    } catch (e) { console.error(e); }
  };

  const addToWardrobe = async (item, categoryName) => {
    const exists = wardrobe.find(i => i.id === item.id);
    if (exists) {
      Alert.alert("Bilgi", "Bu parça zaten dolabında!");
      return;
    }
    const newWardrobe = [...wardrobe, { ...item, category: categoryName || item.category }];
    setWardrobe(newWardrobe);
    try {
      await AsyncStorage.setItem('wardrobe', JSON.stringify(newWardrobe));
      Alert.alert("Eklendi", "Dolabına eklendi! ✨");
    } catch (e) { console.error(e); }
  };

  const removeFromWardrobe = async (itemId) => {
    const newWardrobe = wardrobe.filter(item => item.id !== itemId);
    setWardrobe(newWardrobe);
    try {
      await AsyncStorage.setItem('wardrobe', JSON.stringify(newWardrobe));
    } catch (e) { console.error(e); }
  };

  const removeFromWishlist = async (itemId) => {
    const newWishlist = wishlist.filter(item => item.id !== itemId);
    setWishlist(newWishlist);
    try {
      await AsyncStorage.setItem('wishlist', JSON.stringify(newWishlist));
    } catch (e) { console.error(e); }
  };

  return (
    <WardrobeContext.Provider value={{ 
      wardrobe, 
      wishlist,
      userProfile, 
      isAuthenticated, isLoading, // <-- YENİ: Dışarıya açtık
      loginUser, // <-- YENİ
      logoutUser, 
      updateUserProfile,
      basicsCatalog: BASICS_CATALOG,
      addToWardrobe, 
      removeFromWardrobe, 
      removeFromWishlist,
      clearAllData 
    }}>
      {children}
    </WardrobeContext.Provider>
  );
};

export const useWardrobe = () => useContext(WardrobeContext);