import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useRouter } from "expo-router";

import SwipeableCard from "@/components/SwipeableCard";
import ActionButtons from "@/components/ActionButtons";
import * as MatchContext from "../../src/context/MatchContext";

const PEOPLE = [
  {
    id: 1,
    name: "Alex",
    info: "Designer • 24",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  },
  {
    id: 2,
    name: "Brian",
    info: "Developer • 26",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    id: 3,
    name: "Catherine",
    info: "Photographer • 23",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    id: 4,
    name: "Daniel",
    info: "UI/UX • 25",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
  },
  {
    id: 5,
    name: "Emily",
    info: "Content Creator • 22",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
];

export default function HomeScreen() {
  const [cards, setCards] = useState(PEOPLE);
  const [like, setLike] = useState(0);
  const [pass, setPass] = useState(0);

  const { addMatch } = MatchContext.useMatch();
  const router = useRouter();

  const handleSwipe = (dir: "left" | "right") => {
    if (cards.length === 0) return;

    const current = cards[0];

    if (dir === "right") {
      setLike((v) => v + 1);
      addMatch({
        id: current.id,
        name: current.name,
        info: current.info,
        image: current.image,
      });
    } else {
      setPass((v) => v + 1);
    }

    setCards((prev) => prev.slice(1));
  };

  const resetMatch = () => {
    setCards(PEOPLE);
    setLike(0);
    setPass(0);
  };

  return (
    <LinearGradient colors={["#0b1220", "#020617"]} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => alert("Profile")}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={styles.profile}
          />
        </TouchableOpacity>

        <View style={{ alignItems: "center" }}>
          <Text style={styles.title}>SwipeMatch</Text>
          <Text style={styles.progress}>{cards.length} profiles left</Text>
        </View>

        <TouchableOpacity onPress={() => router.push("/orders")}>
          <View style={styles.chatIcon}>
            <Text style={{ fontSize: 22 }}>💬</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.cardArea}>
        {cards.length === 0 ? (
          <Animated.View entering={FadeIn} style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No More Profiles</Text>
            <Text style={styles.emptyText}>
              You’ve reviewed all matches.
            </Text>

            <TouchableOpacity onPress={resetMatch} style={styles.resetBtn}>
              <Text style={styles.resetText}>Start Again</Text>
            </TouchableOpacity>
          </Animated.View>
        ) : (
          cards
            .slice(0, 3)
            .map((item, index) => {
              const scale = 1 - index * 0.06;
              const translateY = index * 18;
              const opacity = 1 - index * 0.2;

              return (
                <Animated.View
                  key={item.id}
                  entering={FadeIn.delay(index * 80)}
                  exiting={FadeOut.duration(200)}
                  style={{
                    position: "absolute",
                    transform: [{ scale }, { translateY }],
                    opacity,
                  }}
                >
                  {index === 0 ? (
                    <SwipeableCard data={item} onSwipe={handleSwipe} />
                  ) : (
                    <View style={styles.cardPlaceholder}>
                      <Image source={{ uri: item.image }} style={styles.image} />
                      <LinearGradient
                        colors={["transparent", "rgba(0,0,0,0.6)"]}
                        style={styles.overlay}
                      />
                    </View>
                  )}
                </Animated.View>
              );
            })
            .reverse()
        )}
      </View>

      {cards.length > 0 && (
        <ActionButtons
          onLeft={() => handleSwipe("left")}
          onRight={() => handleSwipe("right")}
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    marginTop: 60,
    marginHorizontal: 24,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.06)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  profile: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: "#22c55e",
  },

  chatIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.08)",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },

  progress: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 2,
  },

  cardArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  cardPlaceholder: {
    width: 330,
    height: 460,
    borderRadius: 30,
    overflow: "hidden",
  },

  image: { width: "100%", height: "100%" },

  overlay: {
    position: "absolute",
    bottom: 0,
    height: 180,
    width: "100%",
  },

  emptyState: {
    alignItems: "center",
    paddingHorizontal: 40,
  },

  emptyTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },

  emptyText: {
    color: "#94a3b8",
    marginBottom: 20,
    textAlign: "center",
  },

  resetBtn: {
    backgroundColor: "#22c55e",
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 24,
  },

  resetText: {
    color: "#fff",
    fontWeight: "700",
  },
});
