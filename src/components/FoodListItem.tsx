import { Food } from '@/types';
import { Image } from "expo-image";
import { Text, View } from 'react-native';

interface FoodListItemProps {
    food: Food;
}

const FoodListItem = ({ food }: FoodListItemProps) => {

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
                    <Text className="font-semibold text-primary">Rs.{(food.price)}</Text>
                </View>
            </View>
        </View>
    )
}

export default FoodListItem