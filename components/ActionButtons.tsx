import { StyleSheet, Pressable, View, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

export default function ActionButtons({ onLeft, onRight }: any) {
  const scaleLeft = useSharedValue(1);
  const scaleRight = useSharedValue(1);

  const leftStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleLeft.value }],
  }));

  const rightStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleRight.value }],
  }));

  return (
    <View style={styles.container}>
      <Pressable
        onPressIn={() => {
          scaleLeft.value = withSpring(0.85);
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }}
        onPressOut={() => {
          scaleLeft.value = withSpring(1);
          onLeft();
        }}
      >
        <Animated.View style={[styles.nope, leftStyle]}>
          <Text style={styles.icon}>✕</Text>
        </Animated.View>
      </Pressable>

      <Pressable
        onPressIn={() => {
          scaleRight.value = withSpring(0.85);
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }}
        onPressOut={() => {
          scaleRight.value = withSpring(1);
          onRight();
        }}
      >
        <Animated.View style={[styles.like, rightStyle]}>
          <Text style={styles.icon}>❤</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    paddingBottom: 36,
    paddingTop: 10,
  },

  like: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#22c55e",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  nope: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#ef4444",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  icon: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
  },
});
