import { Link } from "expo-router";
import { Text, View } from "react-native";

const SignUp = () => {
  return (
    <View>
      <Text>signUp</Text>
      <Link href="/(auth)/sign-up" className="text-blue-500">
        Sign In
      </Link>
    </View>
  );
};

export default SignUp;
