import CategoryCard from "@/components/CategoryCard";
import { MOCK_CATEGORIES } from "@/mockData/foodData";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Truck } from "lucide-react-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {

    const onPressCategory = (categoryId: string) => {
        router.push({ pathname: "/menu", params: { categoryId } });
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="h-[25%] relative">
                <View className="absolute z-10 right-3 top-3 bg-surface/30 p-2">
                    <Text className="text-surface/60">Demo App by QRCoders</Text>
                </View>
                <Image
                    source={{ uri: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=774&auto=format&fit=crop" }}
                    style={{ width: "100%", height: "100%" }}
                    contentFit="cover"
                    transition={150}
                />
                <View className="absolute inset-0 flex justify-center items-center bg-black/30">
                    <Text className="text-4xl font-bold text-surface">Welcome to</Text>
                    <Text className="text-5xl font-bold text-surface">Curry House</Text>
                </View>
            </View>

            <View className="px-4 pt-4 py-5">
                <Text className="text-3xl font-bold text-center">Curry House</Text>
                <Text className="text-xl text-center text-primary-300">Opens: 10:00 - 22:00</Text>

                <View className="flex flex-row items-center justify-center gap-3 bg-muted/20 py-2 rounded-full my-3">
                    <View className="bg-primary rounded-full p-2">
                        <Truck color={"#fff"} />
                    </View>
                    <View>
                        <Text className="font-bold text-xl">Delivery Time: 15-20 min</Text>
                        <Text>Delivery Charge: Rs. 50, Min. Order: 200</Text>
                    </View>
                </View>
            </View>
            <ScrollView
                contentContainerStyle={{ padding: 16, paddingTop: 8 }}
            >
                <View className="flex-row flex-wrap pl-3">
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