import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
  
  export default function ProductCardSkeleton() {
    const opacity = useSharedValue(0.4);
  
    useEffect(() => {
      opacity.value = withRepeat(
        withTiming(1, {
          duration: 800,
        }),
        -1,
        true
      );
    }, []);
  
    const animatedStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
    }));
  
    return (
      <View style={styles.card}>
        <Animated.View
          style={[
            styles.image,
            animatedStyle,
          ]}
        />
  
        <View style={styles.content}>
          <Animated.View
            style={[
              styles.title,
              animatedStyle,
            ]}
          />
  
          <Animated.View
            style={[
              styles.category,
              animatedStyle,
            ]}
          />
  
          <Animated.View
            style={[
              styles.button,
              animatedStyle,
            ]}
          />
        </View>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    card: {
      backgroundColor: "#fff",
      borderRadius: 22,
      overflow: "hidden",
      marginBottom: 16,
    },
  
    image: {
      width: "100%",
      height: 180,
      backgroundColor: "#E5E7EB",
    },
  
    content: {
      padding: 14,
    },
  
    title: {
      width: 180,
      height: 18,
      borderRadius: 8,
      backgroundColor: "#E5E7EB",
    },
  
    category: {
      marginTop: 12,
      width: 100,
      height: 14,
      borderRadius: 8,
      backgroundColor: "#E5E7EB",
    },
  
    button: {
      marginTop: 20,
      width: "100%",
      height: 42,
      borderRadius: 12,
      backgroundColor: "#E5E7EB",
    },
  });