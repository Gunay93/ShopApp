import EmptyState from "@/components/empty";
import ProductDetailSkeleton from "@/components/skeletons/product-detail-skeleton";
import { useProduct } from "@/hooks/useProduct";
import { useCartStore } from "@/store/cart-store";
import { FontAwesome } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const {
    data: product,
    isLoading,
    isError,
  } = useProduct(id as string);

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const toggleFavorite = useCartStore(
    (state) => state.toggleFavorite
  );

  const favorite = useCartStore((state) =>
    state.favorites.some(
      (f) => f.id === product?.id
    )
  );


  if (isLoading) {
    return <ProductDetailSkeleton />
  }
  if (isError || !product) {
    return (
      <EmptyState
        animation={require("@/assets/animations/empty-product.json")}
        title="Məhsul tapılmadı"
        subtitle="Bu məhsul mövcud deyil və ya silinmiş ola bilər"
        buttonText="Ana səhifə"
        onPress={() => router.push("/")}
      />
    );
  }
  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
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
            size={24}
            color={favorite ? "#EF4444" : "#fff"}
          />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          {product.title}
        </Text>
        <Text>
          {product.category}
        </Text>
        <Text style={styles.price}>
          {product.price} AZN
        </Text>
        <Text style={styles.rating}>
          ⭐ {product.rating.rate}
          ({product.rating.count})
        </Text>

        <Text style={styles.descTitle}>
          Məhsul haqqında
        </Text>

        <Text style={styles.desc}>
          {product.description}
        </Text>
        <Pressable
          style={styles.cartBtn}
          onPress={() => {
            addToCart(product);

            Toast.show({
              type: "success",
              text1: "Səbətə əlavə edildi",
              visibilityTime: 2000,
            });
          }}
        >
          <Text style={styles.cartText}>
            Səbətə əlavə et
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },

  content: {
    padding: 16,
  },
  rating: {
    marginTop: 5
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

  price: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "700",
    color: "#10B981",
  },

  descTitle: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  desc: {
    marginTop: 8,
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  imageContainer: {
    position: "relative",
  },

  favoriteBtn: {
    position: "absolute",
    right: 16,
    top: 16,

    width: 42,
    height: 42,
    borderRadius: 21,

    backgroundColor: "rgba(0,0,0,0.35)",

    justifyContent: "center",
    alignItems: "center",
  },


  cartBtn: {
    marginTop: 25,
    backgroundColor: "#111827",
    paddingVertical: 15,
    borderRadius: 14,

    alignItems: "center",
  },


  cartText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});