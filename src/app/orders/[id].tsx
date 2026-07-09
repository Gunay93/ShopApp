import { useCartStore } from "@/store/cart-store";
import { router, useLocalSearchParams } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import EmptyState from "@/components/empty";
import { useEffect } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export default function OrderDetail() {
  const { id } = useLocalSearchParams();
  const orders = useCartStore((state) => state.orders);

  const order = orders.find((o) => o.id === id);
  const steps = [
    "Sifariş qəbul edildi",
    "Ödəniş təsdiqləndi",
    "Hazırlanır",
    "Kuryerə verildi",
    "Çatdırıldı",
  ];

  const statusIndex: Record<string, number> = {
    pending: 0,
    processing: 1,
    shipped: 3,
    delivered: 4,
    cancelled: -1,
  };

  const currentIndex = statusIndex[order?.status ?? 0] ?? 0;

  const progress =
    order?.status === "cancelled"
      ? 0
      : (currentIndex / (steps.length - 1)) * 100;

  const progressValue = useSharedValue(0);

  useEffect(() => {
    progressValue.value = withTiming(progress, {
      duration: 800,
    });
  }, [progress]);

  const animatedBar = useAnimatedStyle(() => {
    return {
      width: `${progressValue.value}%`,
    };
  });
  if (!order) {
    return (
      <EmptyState
        animation={require("@/assets/animations/empty-order.json")}
        title="Sifariş tapılmadı"
        subtitle="Bu sifariş mövcud deyil və ya silinmiş ola bilər"
        buttonText="Ana səhifəyə qayıt"
        onPress={() => router.push("/")}
      />
    );
  }
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Sifariş #{order.id}
      </Text>

      <Text style={styles.sectionTitle}>
        Sifariş vəziyyəti
      </Text>

      <View style={styles.progressContainer}>
        <View style={styles.progressBarBg}>
          <Animated.View
            style={[
              styles.progressBarFill,
              animatedBar,
            ]}
          />
        </View>

        <Text style={styles.progressText}>
          {Math.round(progress)}% tamamlandı
        </Text>
      </View>

      {steps.map((step, index) => {
        const active = index <= currentIndex;

        return (
          <View key={step} style={styles.stepRow}>
            <View
              style={[
                styles.stepIcon,
                active && styles.stepIconActive,
              ]}
            />

            <Text
              style={[
                styles.stepText,
                active && styles.activeStepText,
              ]}
            >
              {step}
            </Text>
          </View>
        );
      })}

      <Text style={styles.sectionTitle}>
        Məhsullar
      </Text>

      {order.items.map((item) => (
        <View key={item.id} style={styles.itemCard}>
          <Image
            source={{ uri: item.image }}
            style={styles.image}
          />

          <View style={styles.info}>
            <Text numberOfLines={1} style={styles.name}>
              {item.title}
            </Text>

            <Text style={styles.price}>
              {item.price} AZN × {item.qty}
            </Text>
          </View>
        </View>
      ))}

      <View style={styles.totalBox}>
        <Text style={styles.totalText}>
          Ümumi məbləğ:
        </Text>
        <Text style={styles.totalPrice}>
          {order.total} AZN
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
  },

  sectionTitle: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "600",
  },

  progressContainer: {
    marginTop: 12,
  },

  progressBarBg: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 999,
    overflow: "hidden",
  },

  progressBarFill: {
    height: "100%",
    backgroundColor: "#22C55E",
  },

  progressText: {
    marginTop: 6,
    fontSize: 12,
    color: "#6B7280",
  },

  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },

  stepIcon: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#D1D5DB",
    marginRight: 10,
  },

  stepIconActive: {
    backgroundColor: "#22C55E",
  },

  stepText: {
    color: "#9CA3AF",
  },

  activeStepText: {
    color: "#111827",
    fontWeight: "700",
  },

  itemCard: {
    flexDirection: "row",
    marginTop: 12,
    backgroundColor: "#F9FAFB",
    padding: 10,
    borderRadius: 12,
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },

  info: {
    marginLeft: 10,
    flex: 1,
  },

  name: {
    fontWeight: "600",
  },

  price: {
    marginTop: 4,
    color: "#10B981",
    fontWeight: "700",
  },

  totalBox: {
    marginTop: 20,
    padding: 14,
    backgroundColor: "#111827",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  totalText: {
    color: "#fff",
  },

  totalPrice: {
    color: "#fff",
    fontWeight: "700",
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#F9FAFB",
  },

  notFoundTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },

  notFoundSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 20,
  },
});