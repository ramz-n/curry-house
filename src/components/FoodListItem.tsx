import { useCartStore } from "@/stores/cartStore";
import { Food } from '@/types';
import { formatEUR } from "@/utils/format";
import { Image } from "expo-image";
import { Pressable, Text, View } from 'react-native';
import QuantityStepper from './QuantityStepper';
interface FoodListItemProps {
    food: Food;
}

const FoodListItem = ({ food }: FoodListItemProps) => {

    const quantity = useCartStore((s) => s.getQuantity(food.id));
    const addItem = useCartStore((s) => s.addItem);
    const incrementItem = useCartStore((s) => s.incrementItem);
    const decrementItem = useCartStore((s) => s.decrementItem);

    const unavailable = !food.is_available;

    return (
        <View className={`flex-row bg-white rounded-2xl border border-border p-3 mb-3 
                ${unavailable ? "opacity-50" : ""
            }`}
        >
            <View className="w-20 h-20 rounded-xl bg-primary-50 overflow-hidden mr-3">
                {food.image_url ? (
                    <Image
                        source={{ uri: food.image_url }}
                        style={{ width: "100%", height: "100%" }}
                        contentFit="cover"
                    />
                ) : (
                    <View className="w-full h-full items-center justify-center">
                        <Text className="text-2xl">🍲</Text>
                    </View>
                )}
            </View>

            <View className="flex-1">
                <Text className="font-semibold text-text" numberOfLines={1}>
                    {food.name}
                </Text>
                {food.description ? (
                    <Text className="text-muted text-xs mt-0.5" numberOfLines={2}>
                        {food.description}
                    </Text>
                ) : null}

                <View className="flex-row items-center justify-between mt-2">
                    <Text className="font-semibold text-primary">{formatEUR(food.price)}</Text>

                    {unavailable ? (
                        <View className="bg-border px-3 py-1.5 rounded-full">
                            <Text className="text-muted text-xs font-medium">Unavailable</Text>
                        </View>
                    ) : quantity > 0 ? (
                        <QuantityStepper
                            quantity={quantity}
                            onIncrement={() => incrementItem(food.id)}
                            onDecrement={() => decrementItem(food.id)}
                            size="sm"
                        />
                    ) : (
                        <Pressable
                            onPress={() =>
                                addItem({
                                    foodId: food.id,
                                    name: food.name,
                                    unitPrice: food.price,
                                    imageUrl: food.image_url,
                                })
                            }
                            className="bg-primary px-3 py-1.5 rounded-full active:opacity-80"
                        >
                            <Text className="text-white text-xs font-semibold">Add to Cart</Text>
                        </Pressable>
                    )}
                </View>
            </View>
        </View >
    )
}

export default FoodListItem