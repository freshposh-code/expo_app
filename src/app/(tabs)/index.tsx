import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex items-center justify-center h-screen bg-background">
      <Link href="/(auth)/sign-in" className="text-blue-500">
        <Text className="text-xl text-center font-semibold text-success">
          Welcome to Expo Router!
        </Text>
      </Link>
    </View>
  );
}
