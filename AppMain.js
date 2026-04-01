import { registerRootComponent } from "expo";
import Constants from "expo-constants";
import React, { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const getExpoHost = () => {
  const candidates = [
    Constants.expoConfig?.hostUri,
    Constants.manifest2?.extra?.expoGo?.debuggerHost,
    Constants.manifest?.debuggerHost
  ];

  const hostValue = candidates.find(Boolean) ?? "";
  const host = hostValue.split(":")[0];
  return host || "localhost";
};

const getApiBaseUrl = (port) => {
  const host = getExpoHost();
  return `http://${host}:${port}`;
};

const API_BASE_URL = getApiBaseUrl(4103);

function MainApp() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/events`)
      .then((response) => response.json())
      .then((data) => setItems(data))
      .catch(() => setItems([]));
  }, []);

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Ticket Booking</Text>
        <TextInput
          style={styles.input}
          placeholder="Search movies or events"
          value={search}
          onChangeText={setSearch}
        />
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.poster }} style={styles.poster} />
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.date}>{item.release_date}</Text>
            </View>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff7ed" },
  title: { fontSize: 28, fontWeight: "700", color: "#c2410c", padding: 20 },
  input: { backgroundColor: "#fff", marginHorizontal: 20, marginBottom: 16, borderRadius: 14, padding: 14 },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  card: { backgroundColor: "#fff", borderRadius: 18, padding: 14, marginBottom: 14 },
  poster: { width: "100%", height: 180, borderRadius: 12, marginBottom: 12 },
  cardTitle: { fontSize: 18, fontWeight: "700", color: "#111827" },
  date: { marginTop: 6, color: "#9a3412" }
});

registerRootComponent(MainApp);

export default MainApp;
