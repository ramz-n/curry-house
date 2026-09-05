import Button from "@/components/Button";
import FormInput from "@/components/FormInput";
import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {

    const [submitError, setSubmitError] = useState<string | null>(null);

    const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            email: '',
            password: '',
        }
    });

    const onSubmit = async (values: any) => {
        setSubmitError(null);

        // Simulate login process
        // add actual implementation for login here, e.g., API call to authenticate user

        if (values.email === "" || values.password === "")

            router.replace("/profile");
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
                <Text className="text-2xl font-bold text-text mb-1">Welcome back</Text>
                <Text className="text-muted mb-6">Log in to your account</Text>

                <Controller
                    control={control}
                    name="email"
                    rules={{
                        required: 'Email is required',
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                        }
                    }}
                    render={({ field }) => (
                        <FormInput
                            label="Email"
                            value={field.value}
                            onChangeText={field.onChange}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            error={errors.email?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="password"
                    rules={{
                        required: 'Password is required',
                        min: 8,
                    }}
                    render={({ field }) => (
                        <FormInput
                            label="Password"
                            value={field.value}
                            onChangeText={field.onChange}
                            secureTextEntry
                            error={errors.password?.message}
                        />
                    )}
                />

                {submitError ? (
                    <Text className="text-danger text-sm mb-3">{submitError}</Text>
                ) : null}

                <Button
                    title="Log In"
                    loading={isSubmitting}
                    onPress={handleSubmit(onSubmit)}
                />

                <View className="flex-row justify-center mt-6">
                    <Text className="text-muted">Don't have an account? </Text>
                    <Text className="text-primary font-medium" onPress={() => router.push("/auth/register")}>
                        Register
                    </Text>
                </View>

                <View className="mt-10">
                    <Button
                        title="Go Back to Home"
                        btnType="primary"
                        icon={<ArrowLeft size={16} color="#fff" />}
                        onPress={() => router.replace("/")}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}