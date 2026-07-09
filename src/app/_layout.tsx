import { AnimatedSplashOverlay } from "@/components/animated-icon";
import CustomHeader from "@/components/custom-header";
import { queryClient } from "@/lib/query-client";
import { useCartStore } from "@/store/cart-store";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from "expo-router";
import { useEffect } from "react";
import { useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import AppLayout from "./app-layout";
export default function RootLayout() {
  const colorScheme = useColorScheme();
  const hydrateCart = useCartStore(
    (state) => state.hydrateCart
  );
  const hydrateFavorites = useCartStore(
    (state) => state.hydrateFavorites
  );
  const loadOrders = useCartStore((state) => state.loadOrders);

  useEffect(() => {
    hydrateCart();
    loadOrders();
    hydrateFavorites();
  }, []);
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider
          value={
            colorScheme === "dark"
              ? DarkTheme
              : DefaultTheme
          }
        >
          <AnimatedSplashOverlay />
          <AppLayout>
            <Stack
              screenOptions={{
                header: () => <CustomHeader />,
              }}
            >
              <Stack.Screen name="index" />
            </Stack>
          </AppLayout>
          <Toast />
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}