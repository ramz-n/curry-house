import CategoryCard from "@/components/CategoryCard";
import { MOCK_CATEGORIES } from "@/mockData/foodData";
import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {

    const onPressCategory = (categoryId: string) => {
        router.push({ pathname: "/menu", params: { categoryId } });
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="px-4 pt-4 pb-2">
                <Text className="text-2xl font-bold text-text">Curry House</Text>
                <Text className="text-muted mt-1">Browse our menu by category</Text>
            </View>

            <ScrollView
                contentContainerStyle={{ padding: 8, paddingTop: 10 }}
            >
                <View className="flex-row flex-wrap">
                    {MOCK_CATEGORIES.map((category) => (
                        <View key={category.id} className="mb-3">
                            <CategoryCard category={category} onPress={() => onPressCategory(category.id)} />
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}