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
        </View>
    )
}

export default FoodListItem