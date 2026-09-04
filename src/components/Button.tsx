import { ActivityIndicator, Pressable, PressableProps, Text, View } from 'react-native';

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
                    <View className={`font-semibold text-base flex flex-row items-center justify-center gap-2 
                        
                    `}>
                        {icon}
                        <Text className={`${btnType === 'primary' ? 'text-white' : 'text-primary'}`}>
                            {title}
                        </Text>
                    </View>
                )}
        </Pressable >
    )
}

export default Button