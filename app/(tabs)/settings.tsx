import React from "react";
import { StyleSheet, Text, View, Image, Switch } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp } from "react-native-reanimated";

export default function Settings() {
  return (
    <LinearGradient
      colors={["#0F2027", "#203A43", "#2C5364"]}
      style={styles.container}
    >
      <Animated.View entering={FadeInUp} style={styles.profile}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Brian, 26</Text>
        <Text style={styles.subtitle}>Mobile Developer</Text>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(150)} style={styles.card}>
        <Text style={styles.cardTitle}>Preferences</Text>

        <View style={styles.row}>
          <Text style={styles.rowText}>Show Haptic Feedback</Text>
          <Switch value />
        </View>

        <View style={styles.row}>
          <Text style={styles.rowText}>Enable Animations</Text>
          <Switch value />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(300)} style={styles.card}>
        <Text style={styles.cardTitle}>About App</Text>
        <Text style={styles.aboutText}>
          Swipe Match App
        </Text>
        <Text style={styles.aboutText}>
          Built with React Native, Reanimated & Gesture Handler
        </Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
    paddingHorizontal: 24,
  },
  profile: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 12,
  },
  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  subtitle: {
    color: "#cbd5e1",
    marginTop: 4,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  rowText: {
    color: "#e5e7eb",
    fontSize: 16,
  },
  aboutText: {
    color: "#cbd5e1",
    marginTop: 6,
    fontSize: 14,
  },
});
