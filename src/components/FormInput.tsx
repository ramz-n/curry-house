import { Text, TextInput, TextInputProps, View } from 'react-native';

interface FormInputProps extends TextInputProps {
    label: string;
    error?: string;
}

const FormInput = ({ label, error, multiline, ...rest }: FormInputProps) => {

    return (
        <View className="mb-4">
            <Text className="text-sm font-medium text-text mb-1.5">{label}</Text>
            <TextInput
                className={`bg-white border rounded-xl px-4 ${multiline ? "py-3 h-24 text-top" : "py-3"
                    } text-base text-text ${error ? "border-danger" : "border-border"}`}
                placeholderTextColor="#8A7F7A"
                multiline={multiline}
                textAlignVertical={multiline ? "top" : "center"}
                {...rest}
            />
            {error ? <Text className="text-danger text-xs mt-1">{error}</Text> : null}
        </View>
    )
}

export default FormInput