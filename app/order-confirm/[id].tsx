import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OrderConfirmScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6 pt-8">
                <Text className="text-4xl text-center mb-3">🎉</Text>
                <Text className="text-2xl font-bold text-text text-center">Order Placed!</Text>
                <Text className="text-muted text-center mt-2">
                    Thank you. Your order has been received.
                </Text>

                <View className="mt-8">
                    <Pressable onPress={() => router.replace("/")} className="bg-primary rounded-2xl py-3">
                        <Text className="flex items-center justify-center text-white font-semibold text-center">
                            <ArrowLeft size={16} className="text-white mr-2" />
                            Back to Home
                        </Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    )
}