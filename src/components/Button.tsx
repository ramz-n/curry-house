import { ActivityIndicator, Pressable, PressableProps, Text } from 'react-native';

interface ButtonProps extends PressableProps {
    title: string;
    loading?: boolean;
    btnType?: "primary" | "outline"
    icon?: React.ReactNode;
}

const Button = ({ title, btnType, loading, icon, ...props }: ButtonProps) => {

    return (
        <Pressable className={`flex py-2 rounded-full 
                ${btnType === 'primary' ? 'bg-primary' : 'border border-primary'}
            `}
            {...props}
        >
            {
                loading ? (
                    <ActivityIndicator color="#C1440E" />
                ) : (
                    <Text className={`font-semibold text-base flex items-center justify-center gap-2 
                        ${btnType === 'primary' ? 'text-white' : 'text-primary'}
                    `}>
                        {icon}
                        {title}
                    </Text>
                )}
        </Pressable >
    )
}

export default Button