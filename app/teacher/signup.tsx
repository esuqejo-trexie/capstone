import { Ionicons } from "@expo/vector-icons";
import Checkbox from "expo-checkbox";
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

export default function TeacherSignUp() {
  const { width } = useWindowDimensions();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [retypePassword, setRetypePassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRetypePassword, setShowRetypePassword] = useState(false);

  const handleSignUp = () => {};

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

      {/* Email */}
      <Text className="w-full text-gray-700 text-base mb-1 font-sans-medium">
        School/ Work Email:
      </Text>
      <TextInput
        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 text-lg"
        placeholder="fullname@school.edu.ph"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      {/* Password */}
      <Text className="w-full text-gray-700 text-base mb-1 font-sans-medium">
        Password:
      </Text>
      <View className="w-full border border-gray-300 rounded-lg px-4 py-1 mb-4 flex-row items-center">
        <TextInput
          className="flex-1 text-lg"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye" : "eye-off"}
            size={24}
            color="#6b7280"
          />
        </TouchableOpacity>
      </View>

      {/* Re-type Password */}
      <Text className="w-full text-gray-700 text-base mb-1 font-sans-medium">
        Re-type Password:
      </Text>
      <View
        className={`w-full rounded-lg px-4 py-1 mb-2 flex-row items-center ${
          retypePassword && retypePassword !== password
            ? "border border-red-500"
            : "border border-gray-300"
        }`}
      >
        <TextInput
          className="flex-1 text-lg"
          secureTextEntry={!showRetypePassword}
          value={retypePassword}
          onChangeText={setRetypePassword}
        />
        <TouchableOpacity
          onPress={() => setShowRetypePassword(!showRetypePassword)}
        >
          <Ionicons
            name={showRetypePassword ? "eye" : "eye-off"}
            size={24}
            color="#6b7280"
          />
        </TouchableOpacity>
      </View>

      {retypePassword && retypePassword !== password && (
        <Text className="text-red-500 text-sm mb-4 text-left self-start">
          Password does not match
        </Text>
      )}

      {/* Terms */}
      <View className="flex-row items-center w-full mt-4 mb-6">
        <Checkbox
          value={agree}
          onValueChange={setAgree}
          color={agree ? "#FF6E61" : undefined}
        />
        <Text className="ml-2 text-gray-700 text-base">
          I agree to Terms and Conditions
        </Text>
      </View>

      {/* Sign Up Button */}
      <TouchableOpacity
        className="bg-primary w-full py-3 rounded-full items-center mb-4"
        onPress={handleSignUp}
      >
        <Text className="text-white text-2xl font-sans-semibold">SIGN UP</Text>
      </TouchableOpacity>
    </KeyboardAwareScrollView>
  );
}
