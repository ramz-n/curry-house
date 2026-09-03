import Button from "@/components/Button";
import { router } from "expo-router";
import { CircleUser, LogIn, LogOut } from "lucide-react-native";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 items-center justify-center px-8">
                <CircleUser size={48} color="#9ca3af" />
                <Text className="text-xl font-bold text-text text-center">Welcome</Text>
                <Text className="text-muted text-center mt-2 mb-6">
                    Log in to track your orders, save your details, and check out faster.
                </Text>

                <View className="w-full gap-3">
                    <Button
                        title="Log In"
                        btnType="primary"
                        icon={<LogIn size={16} color="#fff" />}
                        onPress={() => router.push("/auth/login")}
                    />
                    <Button
                        title="Register"
                        btnType="outline"
                        icon={<LogOut size={16} color="#c1440e" />}
                        onPress={() => router.push("/auth/register")}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}