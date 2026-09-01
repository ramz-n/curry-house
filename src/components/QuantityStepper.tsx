import { Pressable, Text, View } from 'react-native';

interface QuantityStepperProps {
    quantity: number;
    onIncrement: () => void;
    onDecrement: () => void;
    size?: "sm" | "md";
}

const QuantityStepper = ({ quantity, onIncrement, onDecrement, size = "sm" }: QuantityStepperProps) => {

    const btnSize = size === "sm" ? "w-7 h-7" : "w-9 h-9";
    const fontSize = size === "sm" ? "text-sm" : "text-base";

    return (
        <View className="flex-row items-center bg-primary-50 rounded-full">
            <Pressable
                onPress={onDecrement}
                className={`${btnSize} items-center justify-center rounded-full`}
                hitSlop={8}
            >
                <Text className={`text-primary font-bold ${fontSize}`}>−</Text>
            </Pressable>
            <Text className={`min-w-[24px] text-center font-semibold text-text ${fontSize}`}>
                {quantity}
            </Text>
            <Pressable
                onPress={onIncrement}
                className={`${btnSize} items-center justify-center rounded-full`}
                hitSlop={8}
            >
                <Text className={`text-primary font-bold ${fontSize}`}>+</Text>
            </Pressable>
        </View>
    )
}

export default QuantityStepper