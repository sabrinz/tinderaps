import { Dimensions, StyleSheet, Text, View, Image } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

const { width } = Dimensions.get("window");
const SWIPE_LIMIT = width * 0.28;

export default function SwipeableCard({ data, onSwipe }: any) {
  const translateX = useSharedValue(0);
  const gesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
    })
    .onEnd(() => {
      if (translateX.value > SWIPE_LIMIT) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        translateX.value = withTiming(width * 1.2, {}, () =>
          runOnJS(onSwipe)("right")
        );
      } else if (translateX.value < -SWIPE_LIMIT) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        translateX.value = withTiming(-width * 1.2, {}, () =>
          runOnJS(onSwipe)("left")
        );
      } else {
        translateX.value = withSpring(0, {
          damping: 15,
          stiffness: 120,
        });
      }
    });

  const cardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-width, 0, width],
      [-14, 0, 14]
    );

    const scale = interpolate(
      Math.abs(translateX.value),
      [0, width],
      [1, 0.98]
    );

    return {
      transform: [
        { translateX: translateX.value },
        { rotate: `${rotate}deg` },
        { scale },
      ],
    };
  });

  const likeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [40, SWIPE_LIMIT], [0, 1]),
    transform: [
      {
        scale: interpolate(translateX.value, [40, SWIPE_LIMIT], [0.8, 1]),
      },
    ],
  }));

  const nopeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-SWIPE_LIMIT, -40], [1, 0]),
    transform: [
      {
        scale: interpolate(translateX.value, [-SWIPE_LIMIT, -40], [1, 0.8]),
      },
    ],
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.card, cardStyle]}>
        <Image source={{ uri: data.image }} style={styles.image} />

        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.85)"]}
          style={styles.gradient}
        />

        <Animated.View style={[styles.likeBox, likeStyle]}>
          <Text style={styles.likeText}>LIKE</Text>
        </Animated.View>

        <Animated.View style={[styles.nopeBox, nopeStyle]}>
          <Text style={styles.nopeText}>NOPE</Text>
        </Animated.View>

        <View style={styles.info}>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.infoText}>{data.info}</Text>
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 330,
    height: 470,
    borderRadius: 32,
    overflow: "hidden",
    backgroundColor: "#000",
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 14,
  },

  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  gradient: {
    position: "absolute",
    bottom: 0,
    height: "55%",
    width: "100%",
  },

  likeBox: {
    position: "absolute",
    top: 44,
    left: 30,
    borderWidth: 3,
    borderColor: "#22c55e",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },

  nopeBox: {
    position: "absolute",
    top: 44,
    right: 30,
    borderWidth: 3,
    borderColor: "#ef4444",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },

  likeText: {
    fontSize: 30,
    fontWeight: "900",
    color: "#22c55e",
  },

  nopeText: {
    fontSize: 30,
    fontWeight: "900",
    color: "#ef4444",
  },

  info: {
    position: "absolute",
    bottom: 28,
    left: 24,
    right: 24,
  },

  name: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
  },

  infoText: {
    color: "#e5e7eb",
    fontSize: 16,
    marginTop: 6,
  },
});
