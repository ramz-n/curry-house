import { Category } from '@/types';
import { Image } from "expo-image";
import { Pressable, Text, View } from 'react-native';

interface CategoryCardProps {
    category: Category;
    onPress?: () => void;
}

const CategoryCard = ({ category, onPress }: CategoryCardProps) => {
    return (
        <Pressable
            onPress={onPress}
            className="w-40 mr-2 rounded-2xl bg-white border border-border overflow-hidden active:opacity-80"
        >
            <View className="w-full h-28 bg-primary-50">
                {category.image_url ? (
                    <Image
                        source={{ uri: category.image_url }}
                        style={{ width: "100%", height: "100%" }}
                        contentFit="cover"
                        transition={150}
                    />
                ) : (
                    <View className="w-full h-full items-center justify-center">
                        <Text className="text-3xl">🍽️</Text>
                    </View>
                )}
            </View>
            <View className="p-3">
                <Text className="font-semibold text-text" numberOfLines={1}>
                    {category.name}
                </Text>
            </View>
        </Pressable>
    )
}

export default CategoryCard