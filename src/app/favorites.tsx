import EmptyState from "@/components/empty";
import { useCartStore } from "@/store/cart-store";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import {
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";

export default function Favorites() {
    const favorites = useCartStore(
        (state) => state.favorites
    );

    const toggleFavorite = useCartStore(
        (state) => state.toggleFavorite
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Sevimlilər {''}
                <FontAwesome
                    name="heart"
                    size={22}
                    color="#EF4444"
                />
            </Text>

            <FlatList
                data={favorites}
                keyExtractor={(item) =>
                    item.id.toString()
                }
                ListEmptyComponent={
                    <EmptyState
                        animation={require("@/assets/animations/empty-favorite.json")}
                        title="Sevimli məhsul yoxdur"
                        subtitle="Bəyəndiyiniz məhsulları ürək işarəsi ilə əlavə edin"
                        buttonText="Alış-verişə başla"
                        onPress={() => router.push("/")}
                    />
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Pressable
                            onPress={() =>
                                router.push(`/product/${item.id}`)
                            }
                        >
                            <Image
                                source={{ uri: item.image }}
                                style={styles.image}
                            />
                        </Pressable>

                        <View style={styles.info}>
                            <Text style={styles.name}>
                                {item.title}
                            </Text>

                            <Text style={styles.price}>
                                {item.price} AZN
                            </Text>

                            <Pressable
                                onPress={() =>
                                    toggleFavorite(item)
                                }
                                style={styles.removeBtn}
                            >
                                <Text style={styles.removeText}>
                                    Sevimlidən çıxar {''}
                                    <FontAwesome
                                        name="heart"
                                        size={12}
                                        color="#EF4444"
                                    />
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#F5F7FA",
    },

    title: {
        fontSize: 26,
        fontWeight: "700",
        marginBottom: 16,
    },

    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 16,
        marginBottom: 12,
    },

    image: {
        width: 90,
        height: 90,
        borderRadius: 12,
    },

    info: {
        flex: 1,
        marginLeft: 12,
        justifyContent: "center",
    },

    name: {
        fontWeight: "700",
        fontSize: 15,
    },

    price: {
        marginTop: 8,
        color: "#10B981",
        fontWeight: "700",
    },

    removeBtn: {
        marginTop: 12,
    },

    removeText: {
        color: "#EF4444",
        fontWeight: "600",
    },
});