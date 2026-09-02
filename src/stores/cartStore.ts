import { CartItem } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CartState {
    items: CartItem[];
    addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
    incrementItem: (foodId: string) => void;
    decrementItem: (foodId: string) => void;
    removeItem: (foodId: string) => void;
    setQuantity: (foodId: string, quantity: number) => void;
    clearCart: () => void;
    getQuantity: (foodId: string) => number;
    subtotal: () => number;
    totalItemCount: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (item, quantity = 1) => {
                set((state) => {
                    const existing = state.items.find((i) => i.foodId === item.foodId);
                    if (existing) {
                        return {
                            items: state.items.map((i) =>
                                i.foodId === item.foodId
                                    ? { ...i, quantity: i.quantity + quantity }
                                    : i
                            ),
                        };
                    }
                    return { items: [...state.items, { ...item, quantity }] };
                });
            },

            incrementItem: (foodId) => {
                set((state) => ({
                    items: state.items.map((i) =>
                        i.foodId === foodId ? { ...i, quantity: i.quantity + 1 } : i
                    ),
                }));
            },

            decrementItem: (foodId) => {
                set((state) => {
                    const existing = state.items.find((i) => i.foodId === foodId);
                    if (!existing) return state;
                    if (existing.quantity <= 1) {
                        return { items: state.items.filter((i) => i.foodId !== foodId) };
                    }
                    return {
                        items: state.items.map((i) =>
                            i.foodId === foodId ? { ...i, quantity: i.quantity - 1 } : i
                        ),
                    };
                });
            },

            removeItem: (foodId) => {
                set((state) => ({
                    items: state.items.filter((i) => i.foodId !== foodId),
                }));
            },

            setQuantity: (foodId, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(foodId);
                    return;
                }
                set((state) => ({
                    items: state.items.map((i) =>
                        i.foodId === foodId ? { ...i, quantity } : i
                    ),
                }));
            },

            clearCart: () => set({ items: [] }),

            getQuantity: (foodId) => {
                return get().items.find((i) => i.foodId === foodId)?.quantity ?? 0;
            },

            subtotal: () => {
                return get().items.reduce(
                    (sum, i) => sum + i.unitPrice * i.quantity,
                    0
                );
            },

            totalItemCount: () => {
                return get().items.reduce((sum, i) => sum + i.quantity, 0);
            },
        }),
        {
            name: "restaurant-app-cart",
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);