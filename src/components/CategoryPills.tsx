import { Category } from '@/types';
import { Pressable, ScrollView, Text } from 'react-native';

interface CategoryPillsProps {
    categories: Category[];
    selectedId: string | null;
    onSelect: (id: string | null) => void;
}

const CategoryPills = ({ categories, selectedId, onSelect }: CategoryPillsProps) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="bg-white border-b border-border min-h-[60px]"
            contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 10, gap: 8 }}
        >
            <Pressable
                onPress={() => onSelect(null)}
                className={`px-4 py-2 rounded-full border ${selectedId === null ? "bg-primary border-primary" : "bg-white border-border"
                    }`}
            >
                <Text className={`font-medium ${selectedId === null ? "text-white" : "text-text"}`}>
                    All
                </Text>
            </Pressable>
            {categories.map((cat) => {
                const isSelected = selectedId === cat.id;
                return (
                    <Pressable
                        key={cat.id}
                        onPress={() => onSelect(cat.id)}
                        className={`px-4 py-2 rounded-full border ${isSelected ? "bg-primary border-primary" : "bg-white border-border"
                            }`}
                    >
                        <Text className={`font-medium ${isSelected ? "text-white" : "text-text"}`}>
                            {cat.name}
                        </Text>
                    </Pressable>
                );
            })}
        </ScrollView>
    )
}

export default CategoryPills

