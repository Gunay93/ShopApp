import EmptyState from "@/components/empty";
import { useCartStore } from "@/store/cart-store";
import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function Orders() {
    const orders = useCartStore((state) => state.orders);
    const statusMap = {
        pending: {
            text: "Gözləyir",
            color: "#F59E0B",
            bg: "#FEF3C7",
        },
        processing: {
            text: "Hazırlanır",
            color: "#2563EB",
            bg: "#DBEAFE",
        },
        shipped: {
            text: "Yoldadır",
            color: "#7C3AED",
            bg: "#EDE9FE",
        },
        delivered: {
            text: "Çatdırılıb",
            color: "#16A34A",
            bg: "#DCFCE7",
        },
        cancelled: {
            text: "Ləğv olunub",
            color: "#DC2626",
            bg: "#FEE2E2",
        },
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sifarişlər</Text>

            <FlatList
                data={orders}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={
                    <EmptyState
                        animation={require("@/assets/animations/empty-box.json")}
                        title="Hələ sifariş yoxdur"
                        subtitle="İlk sifarişinizi verdikdən sonra burada görünəcək"
                        buttonText="Alış-verişə başla"
                        onPress={() => router.push("/")}
                    />
                }
                renderItem={({ item }) => {
                    const status = statusMap[item.status];
                    return (
                        <View style={styles.card}>
                            <View style={styles.header}>
                                <Text style={styles.id}>
                                    Sifariş #{item.id.slice(-6)}
                                </Text>

                                <View style={[
                                    styles.status,
                                    { backgroundColor: status.bg },
                                ]}>
                                    <Text style={[
                                        styles.statusText,
                                        { color: status.color },
                                    ]}
                                    >
                                        {status.text}
                                    </Text>
                                </View>
                            </View>

                            <Text style={styles.date}>
                                {new Date(item.createdAt).toLocaleDateString("az-AZ")}
                            </Text>

                            <View style={styles.row}>
                                <Text style={styles.label}>Məhsul sayı</Text>
                                <Text style={styles.value}>
                                    {item.items.reduce((sum, p) => sum + p.qty, 0)}
                                </Text>
                            </View>

                            <View style={styles.row}>
                                <Text style={styles.label}>Ümumi məbləğ</Text>
                                <Text style={styles.total}>
                                    ₼ {item.total}
                                </Text>
                            </View>

                            <Pressable style={styles.detailBtn} onPress={() => router.push(`/orders/${item.id}`)}>
                                <Text style={styles.detailText}>
                                    Ətraflı bax
                                </Text>
                            </Pressable>
                        </View>
                    )
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
    card: {
        padding: 12,
        backgroundColor: "#fff",
        marginBottom: 10,
        borderRadius: 12,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
    },
    label: {
        color: "#6B7280",
    },

    value: {
        fontWeight: "600",
    },

    total: {
        fontWeight: "700",
        color: "#2563EB",
    },
    detailBtn: {
        marginTop: 16,
        backgroundColor: "#111827",
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: "center",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    detailText: {
        color: "#fff",
        fontWeight: "700",
    },
    status: {
        backgroundColor: "#DCFCE7",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },

    statusText: {
        color: "#15803D",
        fontWeight: "700",
        fontSize: 12,
    },

    date: {
        marginTop: 8,
        color: "#6B7280",
    },
    id: { fontWeight: "700" },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
        backgroundColor: "#F9FAFB",
    },

    emptyTitle: {
        marginTop: 16,
        fontSize: 22,
        fontWeight: "700",
        color: "#111827",
    },

    emptySubtitle: {
        marginTop: 8,
        fontSize: 14,
        color: "#6B7280",
        textAlign: "center",
        lineHeight: 20,
    },
    button: {
        marginTop: 24,
        backgroundColor: "#2563EB",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 12,
    },

    buttonText: {
        color: "#fff",
        fontWeight: "700",
    },
});