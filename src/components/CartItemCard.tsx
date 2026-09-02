import { useCartStore } from '@/stores/cartStore';
import { CartItem } from '@/types';
import { Image } from "expo-image";
import { Trash2Icon } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import QuantityStepper from './QuantityStepper';

const CartItemCard = ({ item }: { item: CartItem }) => {
    const incrementItem = useCartStore((s) => s.incrementItem);
    const decrementItem = useCartStore((s) => s.decrementItem);
    const removeItem = useCartStore((s) => s.removeItem);

    return (
        <View className="flex-row items-center bg-white rounded-2xl border border-border p-3 mb-3">
            <View className="w-16 h-16 rounded-xl bg-primary-50 overflow-hidden mr-3">
                {item.imageUrl ? (
                    <Image source={{ uri: item.imageUrl }} style={{ width: "100%", height: "100%" }} contentFit="cover" />
                ) : (
                    <View className="w-full h-full items-center justify-center">
                        <Text className="text-xl">🍲</Text>
                    </View>
                )}
            </View>

            <View className="flex-1">
                <Text className="font-semibold text-text" numberOfLines={1}>
                    {item.name}
                </Text>
                <Text className="text-muted text-xs mt-0.5">Rs.{(item.unitPrice)} each</Text>
                <Text className="font-semibold text-primary mt-1">
                    Rs.{(item.unitPrice * item.quantity)}
                </Text>
            </View>

            <View className="items-end">
                <QuantityStepper
                    quantity={item.quantity}
                    onIncrement={() => incrementItem(item.foodId)}
                    onDecrement={() => decrementItem(item.foodId)}
                    size="sm"
                />
                <Pressable onPress={() => removeItem(item.foodId)} hitSlop={8} className="mt-2">
                    <Text className="flex flex-row items-center gap-1 outline outline-1 px-2 py-1 rounded-full text-danger text-xs font-medium ">
                        <Trash2Icon className="text-danger" size={14} />
                        Remove</Text>
                </Pressable>
            </View>
        </View>
    )
}

export default CartItemCard