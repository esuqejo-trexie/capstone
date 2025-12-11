import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function TeacherSignIn() {
  const { width } = useWindowDimensions();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    router.push("/teacher/home");
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: "white" }}
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
        paddingBottom: 20,
      }}
      enableOnAndroid={true}
      extraScrollHeight={20}
      keyboardShouldPersistTaps="handled"
    >
      <Image
        source={require("../../assets/general/SmartRead_logo.webp")}
        style={{
          width: width * 0.5,
          height: width * 0.5,
          marginBottom: 20,
        }}
      />

      {/* Name */}
      <Text className="w-full text-gray-700 text-base mb-1 font-sans-medium">
        Name:
      </Text>
      <TextInput
        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 text-lg"
        placeholder="e.g. John Perez"
        value={name}
        onChangeText={setName}
      />

      {/* Password */}
      <Text className="w-full text-gray-700 text-base mb-1 font-sans-medium">
        Password:
      </Text>
      <View className="w-full border border-gray-300 rounded-lg px-4 py-1 mb-10 flex-row items-center">
        <TextInput
          className="flex-1 text-lg"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye" : "eye-off"}
            size={24}
            color="#6b7280"
          />
        </TouchableOpacity>
      </View>

      {/* Sign In Button */}
      <TouchableOpacity
        className="bg-primary w-full py-3 rounded-full items-center mt-4 mb-4"
        onPress={handleSignIn}
      >
        <Text className="text-white text-2xl font-sans-semibold">SIGN IN</Text>
      </TouchableOpacity>
    </KeyboardAwareScrollView>
  );
}
