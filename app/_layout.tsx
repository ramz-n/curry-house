import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import "../global.css";

export default function RootLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <StatusBar />
            <Stack.Screen name="(tabs)" />
        </Stack>
    );
}