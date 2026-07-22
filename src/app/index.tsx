import EmptyState from "@/components/empty";
import ProductCard from "@/components/product-card";
import ProductCardSkeleton from "@/components/skeletons/product-card-skeleton";
import { useProducts } from "@/hooks/useProducts";
import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const {
    data: products = [],
    isLoading,
    isError,
    refetch,
  } = useProducts();
  const [page, setPage] = useState(1);

  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );
  const visibleProducts = filteredProducts.slice(
    0,
    page * 6
  );
  const loadMore = () => {
    if (visibleProducts.length >= filteredProducts.length) {
      return;
    }

    setIsLoadingMore(true);

    setTimeout(() => {
      setPage((prev) => prev + 1);
      setIsLoadingMore(false);
    }, 800);
  };
  if (isLoading) {
    return (
      <FlatList
        data={Array.from({ length: 6 })}
        keyExtractor={(_, index) => index.toString()}
        renderItem={() => (
          <ProductCardSkeleton />
        )}
        contentContainerStyle={{
          padding: 16,
        }}
      />
    );
  }


  if (isError) {
    return (
      <EmptyState
        animation={require("@/assets/animations/error.json")}
        title="Xəta baş verdi"
        subtitle="Məhsulları əldə etmək mümkün olmadı. Zəhmət olmasa bir az sonra yenidən cəhd edin."
        buttonText="Yenidən cəhd et"
        onPress={refetch}
      />
    );
  }
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Mağaza
        </Text>

        <Text style={styles.subtitle}>
          Favorit məhsulunuzu tapın
        </Text>
      </View>
      <TextInput
        placeholder="Məhsul axtar..."
        value={search}
        onChangeText={(text) => {
          setSearch(text);
          setPage(1);
        }}
        style={styles.search}
      />
      <FlatList
        data={visibleProducts}
        keyExtractor={(item) =>
          item.id.toString()
        }
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => (
          <View style={{ height: 14 }} />
        )}
        ListEmptyComponent={
          <EmptyState
            animation={require("@/assets/animations/empty-product.json")}
            title="Məhsul tapılmadı"
            subtitle="Axtardığınız məhsul mövcud deyil"
            buttonText="Axtarışı təmizlə"
            onPress={() => setSearch("")}
          />
        }

        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              router.push({
                pathname: "/product/[id]",
                params: {
                  id: item.id,
                },
              })
            }
          />
        )}
        onEndReached={loadMore}

        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isLoadingMore ? (
            <>
              <ProductCardSkeleton />
              <ProductCardSkeleton />
            </>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#6B7280",
  },
  search: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 48,
    flexShrink: 0,
    marginBottom: 16,
    fontSize: 15,
  }
});