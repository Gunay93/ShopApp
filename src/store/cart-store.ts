import { Order } from "@/types/order";
import { Product } from "@/types/product";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
type CartItem = Product & {
    qty: number;
};
export type FavoriteItem = {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;

    rating: {
        rate: number;
        count: number;
    };
};
const CART_KEY = "mobile-cart-storage";
const FAVORITE_KEY = "mobile-favorite-storage";
type CartState = {
    items: CartItem[];
    orders: Order[];
    favorites: FavoriteItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (id: number) => void;
    clearCart: () => void;
    getCount: () => number;
    addOrder: (items: CartItem[]) => void;
    decreaseQty: (id: number) => void;
    hydrateCart: () => Promise<void>;
    loadOrders: () => Promise<void>;
    toggleFavorite: (item: FavoriteItem) => void;
    clearOrders: () => Promise<void>;
    hydrateFavorites: () => Promise<void>;
};
export const useCartStore = create<CartState>((set, get) => ({
    items: [],
    orders: [],
    favorites: [],
    hydrateCart: async () => {
        const data = await AsyncStorage.getItem(CART_KEY);
        if (data) {
            set({ items: JSON.parse(data) });
        }
    },
    addToCart: async (product) => {
        const items = get().items;

        const existing = items.find(
            (item) => item.id === product.id
        );

        let updatedItems;

        if (existing) {
            updatedItems = items.map((item) =>
                item.id === product.id
                    ? { ...item, qty: item.qty + 1 }
                    : item
            );
        } else {
            updatedItems = [
                ...items,
                { ...product, qty: 1 },
            ];
        }

        set({ items: updatedItems });
        await AsyncStorage.setItem(
            CART_KEY,
            JSON.stringify(updatedItems)
        );
    },
    decreaseQty: async (id) => {
        const items = get().items;

        const item = items.find((i) => i.id === id);
        if (!item) return;

        let updatedItems;

        if (item.qty === 1) {
            updatedItems = items.filter(
                (i) => i.id !== id
            );
        } else {
            updatedItems = items.map((i) =>
                i.id === id
                    ? { ...i, qty: i.qty - 1 }
                    : i
            );
        }

        set({ items: updatedItems });
        await AsyncStorage.setItem(
            CART_KEY,
            JSON.stringify(updatedItems)
        );
    },
    removeFromCart: async (id) => {
        const updatedItems = get().items.filter(
            (item) => item.id !== id
        );

        set({ items: updatedItems });

        await AsyncStorage.setItem(
            CART_KEY,
            JSON.stringify(updatedItems)
        );
    },

    clearCart: async () => {
        set({ items: [] });
        await AsyncStorage.removeItem(CART_KEY);
    },
    getCount: () => {
        return get().items.reduce(
            (sum, item) => sum + item.qty,
            0
        );
    },
    loadOrders: async () => {
        const data = await AsyncStorage.getItem("orders");

        if (data) {
            set({ orders: JSON.parse(data) });
        }
    },
    addOrder: async (items) => {
        const total = items.reduce(
            (sum, item) => sum + item.price * item.qty,
            0
        );

        const newOrder: Order = {
            id: Date.now().toString(),
            items,
            total,
            createdAt: Date.now(),
            status: "delivered",
        };

        const updatedOrders = [newOrder, ...get().orders];

        set({ orders: updatedOrders });

        await AsyncStorage.setItem(
            "orders",
            JSON.stringify(updatedOrders)
        );
    },
    clearOrders: async () => {
        set({ orders: [] });
        await AsyncStorage.removeItem("orders");
    },
    toggleFavorite: async (item) => {
        const favorites = get().favorites;

        const exists = favorites.some(
            (f) => f.id === item.id
        );

        const updatedFavorites = exists
            ? favorites.filter(
                (f) => f.id !== item.id
            )
            : [...favorites, item];

        set({
            favorites: updatedFavorites,
        });

        await AsyncStorage.setItem(
            FAVORITE_KEY,
            JSON.stringify(updatedFavorites)
        );
    },
    hydrateFavorites: async () => {
        const data = await AsyncStorage.getItem(FAVORITE_KEY);
      
        if (!data) return;
      
        const parsed = JSON.parse(data);
      
        if (Array.isArray(parsed)) {
          set({ favorites: parsed });
        } else if (
          parsed?.state &&
          Array.isArray(parsed.state.favorites)
        ) {
          set({ favorites: parsed.state.favorites });
        } else {
          set({ favorites: [] });
        }
      },
}));