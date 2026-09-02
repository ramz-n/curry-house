import { colors } from "@/constants/theme";
import { useCartStore } from "@/stores/cartStore";
import { Tabs } from "expo-router";
import { Home, ShoppingCart, User, UtensilsCrossed } from "lucide-react-native";

export default function TabsLayout() {
    const itemCount = useCartStore((s) => s.totalItemCount());

    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.muted,
            tabBarStyle: { borderTopColor: colors.border },
        }} >
            <Tabs.Screen name="index" options={{
                title: "Home",
                tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
            }} />

            <Tabs.Screen name="menu" options={{
                title: "Menu",
                tabBarIcon: ({ color, size }) => <UtensilsCrossed color={color} size={size} />,
            }} />

            <Tabs.Screen name="cart" options={{
                title: "Cart",
                tabBarIcon: ({ color, size }) => <ShoppingCart color={color} size={size} />,
                tabBarBadge: itemCount,
            }} />

            <Tabs.Screen name="profile" options={{
                title: "Profile",
                tabBarIcon: ({ color, size }) => <User color={color} size={size} />
            }} />
        </Tabs>
    )
}