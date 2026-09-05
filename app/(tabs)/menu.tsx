import CategoryPills from "@/components/CategoryPills";
import FoodListItem from "@/components/FoodListItem";
import SearchBar from "@/components/SearchBar";
import { MOCK_CATEGORIES, MOCK_FOODS } from "@/mockData/foodData";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MenuScreen() {

    const params = useLocalSearchParams<{ categoryId?: string }>();
    const categories = MOCK_CATEGORIES
    const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(params.categoryId ?? null);
    const [search, setSearch] = useState("");

    const router = useRouter();

    useEffect(() => {
        if (params.categoryId) {
            setSelectedCategoryId(params.categoryId);
        }
    }, [params.categoryId]);

    const foods = MOCK_FOODS

    const filteredFoods = useMemo(() => {
        if (!foods) return [];

        const searchTrimmed = search.trim().toLowerCase();

        return foods.filter((food) => {
            const matchesCategory = params.categoryId ? food.category_id === params.categoryId : true;

            const matchesSearch = searchTrimmed ? food.name.toLowerCase().includes(searchTrimmed) : true;

            return matchesCategory && matchesSearch;
        });

    }, [foods, search, params.categoryId]);

    const onSelect = (id: string | null) => {
        setSelectedCategoryId(id);
        router.setParams({ categoryId: id ?? undefined });
    }

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="px-4 pt-4 pb-2">
                <Text className="text-2xl font-bold text-text">Menu</Text>
                <Text className="text-muted mt-1">Browse our menu by categories</Text>
            </View>

            <View>
                <CategoryPills
                    categories={categories ?? []}
                    selectedId={selectedCategoryId}
                    onSelect={onSelect}
                />
            </View>

            <SearchBar value={search} onChangeText={setSearch} placeholder="Search your favorite food..." />

            <FlatList
                data={filteredFoods}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <View>
                        <FoodListItem food={item} />
                    </View>
                )}
                ListEmptyComponent={() => (
                    <View className="flex-1 items-center justify-center pt-20">
                        <Text className="text-muted text-base font-medium">No dishes found matching your search</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    )
}