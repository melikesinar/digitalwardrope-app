import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Switch } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function NotificationsScreen() {
  const navigation = useNavigation();
  const [isEnabled1, setIsEnabled1] = useState(true);
  const [isEnabled2, setIsEnabled2] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bildirimler</Text>
        <View style={{width: 24}}/>
      </View>

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.label}>Günlük Kombin Önerileri</Text>
          <Switch 
            value={isEnabled1} 
            onValueChange={setIsEnabled1} 
            trackColor={{ false: "#767577", true: "#F3D5FF" }}
            thumbColor={isEnabled1 ? "#6A1B9A" : "#f4f3f4"}
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Kampanya ve Duyurular</Text>
          <Switch 
            value={isEnabled2} 
            onValueChange={setIsEnabled2}
            trackColor={{ false: "#767577", true: "#F3D5FF" }}
            thumbColor={isEnabled2 ? "#6A1B9A" : "#f4f3f4"}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40 },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 20, paddingBottom: 15, borderBottomWidth: 1, borderColor: "#eee"
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  content: { padding: 20 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 25
  },
  label: { fontSize: 16, color: '#333' }
});