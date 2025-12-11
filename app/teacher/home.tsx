import { ImageBackground, StyleSheet, View } from "react-native";

export default function TeacherHome() {
  return (
    <ImageBackground
      source={require("../../assets/general/bg_portrait.webp")}
      style={styles.background}
      resizeMode="cover"
    >
      <View className="absolute inset-0 bg-white opacity-90" />
      {/* Blank page - add your components here */}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
});
