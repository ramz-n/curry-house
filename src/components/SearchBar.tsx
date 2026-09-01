import { TextInput, View } from 'react-native';

interface SearchBarProps {
    value: string;
    placeholder?: string;
    onChangeText: (text: string) => void;
}

const SearchBar = ({ value, placeholder, onChangeText }: SearchBarProps) => {
    return (
        <View className="px-4 py-2 bg-background">
            <TextInput
                id='search'
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor="#8A7F7A"
                className="bg-white border border-border rounded-xl px-4 py-3 text-base text-text"
                returnKeyType="search"
                autoCorrect={false}
            />
        </View>
    )
}

export default SearchBar