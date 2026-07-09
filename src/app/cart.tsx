import EmptyState from "@/components/empty";
import { useCartStore } from "@/store/cart-store";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useAudioPlayer } from "expo-audio";
import { router } from "expo-router";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
export default function Cart() {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );
  const addToCart = useCartStore(
    (state) => state.addToCart
  );
  const decreaseQty = useCartStore(
    (state) => state.decreaseQty
  );

  const clearCart = useCartStore((state) => state.clearCart);
  const total = useCartStore((state) =>
    state.items.reduce(
      (sum, item) =>
        sum + Number(item.price) * item.qty,
      0
    )
  );
  const successSound = require("@/assets/sounds/success.mp3");
  const player = useAudioPlayer(successSound);
  const addOrder = useCartStore((state) => state.addOrder);

  const handleCheckout = () => {
    player.seekTo(0);
    player.play();
    router.push("/checkout-success");
    addOrder(items);
    setTimeout(() => {
      clearCart();
    }, 500);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Səbət</Text>
      <FlatList
        data={items}
        keyExtractor={(item) =>
          item.id.toString()
        }
        contentContainerStyle={{ paddingBottom: 120 }}
        ListEmptyComponent={
          <EmptyState
            animation={require("@/assets/animations/basket.json")}
            title="Səbətiniz boşdur"
            subtitle="Bəyəndiyiniz məhsulları səbətə əlavə edin"
            buttonText="Alış-verişə başla"
            onPress={() => router.push("/")}
          />
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <View style={styles.info}>
              <View style={styles.topRow}>
                <Text
                  numberOfLines={1}
                  style={styles.name}
                >
                  {item.title}
                </Text>
                <Pressable
                  onPress={() =>
                    removeFromCart(item.id)
                  }
                  style={styles.qtyBtn}
                >
                  <FontAwesome
                    name="trash"
                    size={14}
                    color="#fff"
                  />
                </Pressable>
              </View>
              <View style={styles.priceRow}>
                <FontAwesome6 name="manat-sign" size={14} color="#10B981" />
                <Text style={styles.price}>
                  {item.price}
                </Text>
              </View>
              <View style={styles.qtyRow}>
                <Pressable
                  onPress={() => decreaseQty(item.id)}
                  style={styles.qtyBtn}
                >
                  <FontAwesome
                    name="minus"
                    size={14}
                    color="#fff"
                  />
                </Pressable>
                <View style={styles.qtyBox}>
                  <Text style={styles.qtyText}>
                    {item.qty}
                  </Text>
                </View>

                <Pressable
                  onPress={() =>
                    addToCart(item)
                  }
                  style={styles.qtyBtn}
                >
                  <FontAwesome
                    name="plus"
                    size={14}
                    color="#fff"
                  />
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />
      <View style={styles.bottomBar}>
        <View style={styles.totalRow}>
          <Text style={styles.totalText}>
            Ümumi məbləğ:
          </Text>

          <View style={styles.moneyRow}>
            <FontAwesome6 name="manat-sign" size={14} />
            <Text style={styles.priceText}>
              {total}
            </Text>
          </View>
        </View>

        <Pressable style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>
            Təsdiqlə
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
  },

  emptyTitle: {
    // marginTop: 20,
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },

  emptySubtitle: {
    marginTop: 10,
    textAlign: "center",
    color: "#6B7280",
    lineHeight: 22,
  },

  shopButton: {
    marginTop: 30,
    backgroundColor: "#2563EB",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
  },

  shopButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 16,
    justifyContent: "space-between",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  image: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },

  price: {
    marginTop: 4,
    color: "#10B981",
    fontWeight: "700",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 10,
  },

  qtyBtn: {
    backgroundColor: "#111827",
    padding: 8,
    borderRadius: 10,
  },

  qtyBox: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
  },

  qtyText: {
    fontWeight: "700",
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,

    backgroundColor: "#fff",
    padding: 16,

    borderTopWidth: 1,
    borderColor: "#eee",
  },

  totalRow: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    marginBottom: 10
  },

  moneyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  totalText: {
    fontSize: 16,
    fontWeight: "600",
  },

  priceText: {
    fontSize: 16,
    fontWeight: "700",
  },

  checkoutBtn: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "700",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
  },
});