import Button from "@/components/Button";
import CartItemCard from "@/components/CartItemCard";
import { useCartStore } from "@/stores/cartStore";
import { formatEUR } from "@/utils/format";
import { router } from "expo-router";
import { ReceiptText } from "lucide-react-native";
import { Alert, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CartScreen() {
    const items = useCartStore((s) => s.items);
    const subtotal = useCartStore((s) => s.subtotal());
    const clearCart = useCartStore((s) => s.clearCart);

    const onSubmit = () => {
        if (items.length === 0) {
            Alert.alert("Your cart is empty", "Add something from the menu first.");
            return;
        }

        // Handle order submission logic here
        clearCart();
        router.replace({ pathname: "/order-confirm/[id]", params: { id: "1" } });
    }

    return (
        <SafeAreaView className="flex-1 bg-background">
            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }} keyboardShouldPersistTaps="handled">
                <View className="pb-3">
                    <Text className="text-2xl font-bold text-text">Cart</Text>
                    <Text className="text-muted mt-1">Your cart items</Text>
                </View>

                {items.length === 0 ?
                    <Text className="text-center mt-20">Your cart is empty.</Text> :

                    <View>
                        {items.map((item) => (
                            <CartItemCard key={item.foodId} item={item} />
                        ))}

                        <Text className="text-lg font-bold text-text mt-4 mb-3">Order Summary</Text>
                        <View className="bg-white rounded-2xl border border-border p-4 mb-4">
                            {items.map((item) => (
                                <View key={item.foodId} className="flex-row justify-between mb-1.5">
                                    <Text className="text-text text-sm flex-1" numberOfLines={1}>
                                        {item.quantity} × {item.name}
                                    </Text>
                                    <Text className="text-text text-sm font-medium">
                                        {formatEUR(item.unitPrice * item.quantity)}
                                    </Text>
                                </View>
                            ))}
                            <View className="h-px bg-border my-2" />
                            <View className="flex-row justify-between">
                                <Text className="text-text font-semibold">Total</Text>
                                <Text className="text-primary font-bold text-base">{formatEUR(subtotal)}</Text>
                            </View>
                        </View>

                        <Button
                            title="Place Order"
                            btnType="primary"
                            icon={<ReceiptText size={16} color="#fff" />}
                            onPress={onSubmit}
                        />
                    </View>
                }

            </ScrollView>
        </SafeAreaView>
    )
}