import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CheckoutSuccess() {
    return (
        <View style={styles.container}>
            <View style={styles.iconBox}>
                <AntDesign name="check-circle" size={90} color="#22C55E" />
            </View>

            <Text style={styles.title}>
                Sifariş uğurla tamamlandı
            </Text>

            <Text style={styles.subtitle}>
                Sizin sifarişiniz qəbul edildi və hazırlanır
            </Text>

            <Pressable
                style={styles.button}
                onPress={() => router.replace("/")}
            >
                <Text style={styles.buttonText}>
                    Alış-verişə davam et
                </Text>
            </Pressable>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F7FA",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },

    iconBox: {
        marginBottom: 20,
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#111827",
        textAlign: "center",
    },

    subtitle: {
        marginTop: 10,
        fontSize: 14,
        color: "#6B7280",
        textAlign: "center",
        lineHeight: 20,
    },

    button: {
        marginTop: 30,
        backgroundColor: "#2563EB",
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 14,
    },

    buttonText: {
        color: "#fff",
        fontWeight: "700",
    },
});