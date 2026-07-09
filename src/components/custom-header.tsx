import { useCartStore } from "@/store/cart-store";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
export default function CustomHeader() {
    const insets = useSafeAreaInsets();
    const count = useCartStore((state) => state.getCount());
    const favoritesCount = useCartStore(
        (state) => state.favorites.length
    );
    return (
        <View style={{ ...styles.header, paddingTop: insets.top }}>
            <View style={styles.left}>
                <Pressable onPress={() => router.push("/")}>
                    <Image
                        source={require("@/assets/images/logo.png")}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </Pressable>
            </View>

            <View style={styles.center}>
                <Text style={styles.title}>Mağaza</Text>
                <Text style={styles.subtitle}>Məhsullarımızı kəşf et</Text>
            </View>

            <View style={styles.right}>
                <Pressable
                    style={styles.iconBtn}
                    onPress={() => router.push("/favorites")}
                >
                    <FontAwesome
                        name="heart"
                        size={22}
                        color="#EF4444"
                    />

                    {favoritesCount > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>
                                {favoritesCount}
                            </Text>
                        </View>
                    )}
                </Pressable>
                <Pressable onPress={() => router.push("/orders")}>
                    <Ionicons
                        name="receipt-outline"
                        size={24}
                        color="#111827"
                    />
                </Pressable>
                <Pressable onPress={() => router.push("/cart")}>
                    <Ionicons
                        name="cart-outline"
                        size={24}
                        color="#111827"
                    />
                    {count > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{count}</Text>
                        </View>
                    )}
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        height: 90,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",

        backgroundColor: "#fff",

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },

        elevation: 4,
    },

    left: {
        width: 40,
    },

    logo: {
        width: 80,
    },

    center: {
        flex: 1,
        alignItems: "center",
    },

    title: {
        fontSize: 18,
        fontWeight: "800",
        color: "#111827",
    },
    shop_icon: {
        marginRight: 4
    },
    subtitle: {
        fontSize: 12,
        color: "#6B7280",
    },

    right: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },

    badge: {
        position: "absolute",
        top: -4,
        right: -6,

        backgroundColor: "red",
        minWidth: 18,
        height: 18,
        borderRadius: 9,

        justifyContent: "center",
        alignItems: "center",
    },

    badgeText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "700",
    },
    iconBtn: {
        position: "relative",
      },
});