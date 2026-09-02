import { ActivityIndicator, Pressable, PressableProps, Text } from 'react-native';

interface ButtonProps extends PressableProps {
    title: string;
    loading?: boolean;
    variant?: "primary" | "secondary" | "danger" | "outline";
    size?: "sm" | "md" | "lg";
}

const variantClasses: Record<string, string> = {
    primary: "bg-primary active:bg-primary-600",
    secondary: "bg-primary-100 active:bg-primary-200",
    danger: "bg-danger active:opacity-90",
    outline: "bg-transparent border border-primary",
};

const textVariantClasses: Record<string, string> = {
    primary: "text-white",
    secondary: "text-primary-700",
    danger: "text-white",
    outline: "text-primary",
};

const sizeClasses: Record<string, string> = {
    sm: "px-3 py-2",
    md: "px-4 py-3",
    lg: "px-6 py-4",
};

const Button = ({ title, loading, variant = "outline", size = "md", disabled, ...props }: ButtonProps) => {

    const isDisabled = disabled || loading;

    return (
        <Pressable
            disabled={isDisabled}
            className={`rounded-xl items-center justify-center flex-row ${variantClasses[variant]} ${sizeClasses[size]} ${isDisabled ? "opacity-50" : ""
                }`}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={variant === "outline" || variant === "secondary" ? "#C1440E" : "#fff"} />
            ) : (
                <Text className={`font-semibold text-base ${textVariantClasses[variant]}`}>{title}</Text>
            )}
        </Pressable>
    )
}

export default Button