import { Link, router } from "expo-router";
import { Pressable, Text, View } from "react-native";

const SignUp = () => {
  return (
    <View className="flex-1 items-center justify-center bg-black dark:bg-white">
      <Text className="text-white dark:text-black">signUp</Text>

      <Pressable onPress={() => router.replace("/(tabs)")}>
        <Text className="text-blue-500">Create account</Text>
      </Pressable>

      <Link href="/(auth)/sign-in" replace className="mt-4 text-blue-500">
        Already have an account? Sign in
      </Link>
    </View>
  );
};

export default SignUp;
