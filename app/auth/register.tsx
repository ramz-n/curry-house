import Button from "@/components/Button";
import FormInput from "@/components/FormInput";
import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {

    const [submitError, setSubmitError] = useState<string | null>(null);

    const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
        }
    });

    const onSubmit = async (values: any) => {
        setSubmitError(null);

        // Simulate login process
        // add actual implementation for login here, e.g., API call to authenticate user

        router.replace("/profile");
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
                <Text className="text-2xl font-bold text-text mb-1">Create your account</Text>
                <Text className="text-muted mb-6">It only takes a minute</Text>

                <Controller
                    control={control}
                    name="firstName"
                    render={({ field }) => (
                        <FormInput
                            label="First Name"
                            value={field.value}
                            onChangeText={field.onChange}
                            error={errors.firstName?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="lastName"
                    render={({ field }) => (
                        <FormInput
                            label="Last Name"
                            value={field.value}
                            onChangeText={field.onChange}
                            error={errors.lastName?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="email"
                    rules={{
                        required: 'Email is required'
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
                    name="phone"
                    rules={{
                        required: 'Phone is required'
                    }}
                    render={({ field }) => (
                        <FormInput
                            label="Phone"
                            value={field.value}
                            onChangeText={field.onChange}
                            keyboardType="phone-pad"
                            error={errors.phone?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="password"
                    rules={{
                        required: 'Password is required',
                        min: 8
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
                <Controller
                    control={control}
                    name="confirmPassword"
                    rules={{
                        required: 'Password is required',
                        min: 8
                    }}
                    render={({ field }) => (
                        <FormInput
                            label="Confirm Password"
                            value={field.value}
                            onChangeText={field.onChange}
                            secureTextEntry
                            error={errors.confirmPassword?.message}
                        />
                    )}
                />

                {submitError ? (
                    <Text className="text-danger text-sm mb-3">{submitError}</Text>
                ) : null}

                <Button title="Register" loading={isSubmitting} onPress={handleSubmit(onSubmit)} />

                <View className="flex-row justify-center mt-6">
                    <Text className="text-muted">Already have an account? </Text>
                    <Text className="text-primary font-medium" onPress={() => router.push("/auth/login")}>
                        Log In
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