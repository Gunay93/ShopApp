import { useCartStore } from "@/store/cart-store";
import { Product } from "@/types/product";
import { FontAwesome } from "@expo/vector-icons";
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
type Props = {
  product: Product;
  onPress: () => void;
};

export default function ProductCard({
  product,
  onPress,
}: Props) {
  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const handleAddToCart = () => {
    addToCart(product);

    Toast.show({
      type: "success",
      text1: `${product.title} səbətə əlavə edildi`,
      visibilityTime: 2000,
    });
  };
  const toggleFavorite = useCartStore(
    (state) => state.toggleFavorite
  );

  const favorite = useCartStore((state) =>
    state.favorites.some(
      (f) => f.id === product.id
    )
  );

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={{padding: 25}}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
        />

        <Pressable
          style={styles.favoriteBtn}
          onPress={() =>
            toggleFavorite({
              id: product.id,
              title: product.title,
              price: product.price,
              image: product.image,
              category: product.category,
              rating: product.rating,
            })
          }
        >
          <FontAwesome
            name={favorite ? "heart" : "heart-o"}
            size={22}
            color={favorite ? "#EF4444" : "#fff"}
          />
        </Pressable>

        <View style={styles.priceBadge}>
          <Text style={styles.priceText}>
            ${product.price}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text
          numberOfLines={2}
          style={styles.title}
        >
          {product.title}
        </Text>

        <Text style={styles.category}>
          {product.category}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.rating}>
            <FontAwesome5 name="star" size={14} color="#F59E0B" /> {product.rating.rate}
          </Text>

          <Text style={styles.seeMore}>
            Ətraflı <Entypo name="arrow-long-right" size={12} color="#11aeb4" />
          </Text>
        </View>
        <Pressable
          onPress={handleAddToCart}
          style={({ pressed }) => [
            styles.addToCart,
            pressed && styles.addToCartPressed,
          ]}
        >
          <FontAwesome5 name="shopping-bag" size={14} color="#fff" />
          <Text style={styles.addToCartText}>
            Səbətə əlavə et
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 22,
    marginBottom: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 4,
  },

  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },

  image: {
    width: "100%",
    height: 180,
  },

  favoriteBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  priceBadge: {
    position: "absolute",
    left: 10,
    bottom: 10,

    backgroundColor: "#2563EB",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  priceText: {
    color: "#fff",
    fontWeight: "700",
  },

  content: {
    padding: 14,
  },

  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    minHeight: 42,
  },

  category: {
    marginTop: 6,
    fontSize: 12,
    color: "#9CA3AF",
    textTransform: "uppercase",
  },

  bottomRow: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rating: {
    fontWeight: "600",
    color: "#F59E0B",
  },

  seeMore: {
    color: "#11aeb4",
    fontWeight: "600",
  },
  addToCart: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#111827",
    paddingVertical: 10,
    borderRadius: 14,
    gap: 8,
  },

  addToCartPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  addToCartText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
});