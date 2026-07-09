import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

export default function ProductDetailSkeleton() {
    const opacity = useSharedValue(0.4);

    useEffect(() => {
        opacity.value = withRepeat(
            withTiming(1, { duration: 800 }),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.image,
                    animatedStyle,
                ]}
            />

            <Animated.View
                style={[
                    styles.title,
                    animatedStyle,
                ]}
            />

            <Animated.View
                style={[
                    styles.price,
                    animatedStyle,
                ]}
            />

            <Animated.View
                style={[
                    styles.text,
                    animatedStyle,
                ]}
            />

            <Animated.View
                style={[
                    styles.text,
                    animatedStyle,
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#fff",
    },

    image: {
        height: 300,
        backgroundColor: "#E5E7EB",
        borderRadius: 20,
    },

    title: {
        marginTop: 20,
        width: "80%",
        height: 24,
        backgroundColor: "#E5E7EB",
        borderRadius: 8,
    },

    price: {
        marginTop: 15,
        width: 100,
        height: 18,
        backgroundColor: "#E5E7EB",
        borderRadius: 8,
    },

    text: {
        marginTop: 15,
        width: "100%",
        height: 14,
        backgroundColor: "#E5E7EB",
        borderRadius: 8,
    },
});