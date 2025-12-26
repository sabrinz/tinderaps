import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as MatchContext from "../../src/context/MatchContext";

export default function OrdersScreen() {
  const { matches } = MatchContext.useMatch();
  const router = useRouter();

  if (matches.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Belum ada match ❤️</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={matches}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/app/chat",
                params: {
                  id: item.id,
                  name: item.name,
                  image: item.image,
                },
              })
            }
          >
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />

              <View style={styles.overlay}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.info}>{item.info}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  empty: {
    fontSize: 18,
    color: "#888",
  },
  card: {
    height: 160,
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 16,
    backgroundColor: "#111",
  },
  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  info: {
    fontSize: 14,
    color: "#ddd",
    marginTop: 4,
  },
});
