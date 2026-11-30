import { Link, router } from "expo-router";
import { Pressable, Text, View } from "react-native";

const SignIn = () => {
  return (
    <View className="flex-1 items-center justify-center bg-black dark:bg-white">
      <Pressable onPress={() => router.replace("/(tabs)")}>
        <Text className="text-blue-500">Sign in</Text>
      </Pressable>

      <Link href="/(auth)/sign-up" replace className="mt-4 text-blue-500">
        Create an account
      </Link>
    </View>
  );
};

export default SignIn;
