import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CartScreen() {

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="px-4 pt-4 pb-2">
                <Text className="text-2xl font-bold text-text">Cart</Text>
                <Text className="text-muted mt-1">Check your order</Text>
            </View>
        </SafeAreaView>
    )
}