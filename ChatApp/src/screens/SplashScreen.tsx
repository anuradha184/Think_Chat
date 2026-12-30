



import { useEffect } from "react";
import { Image, StatusBar, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useTheme } from "../theme/ThemeProvider";
import { useWebSocketPing } from "../socket/UseWebSocketPing";

type Props = NativeStackNavigationProp<RootStack, "SplashScreen">;

export default function SplashScreen() {
  const navigation = useNavigation<Props>();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  useWebSocketPing(60000);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 2000 });
    scale.value = withTiming(1, { duration: 2000 });
  }, [opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const thinkChatLogo = require("../../assets/thinkchat-logo.jpg");

  return (
    <SafeAreaView className="flex-1 bg-[#F8F6FF]">
      <StatusBar hidden={true} />

      {/* 🌸 Soft circular background elements */}
      <View className="absolute w-full h-full">
        <View
          style={{
            position: "absolute",
            top: -100,
            left: -50,
            width: 250,
            height: 250,
            borderRadius: 125,
            backgroundColor: "#E4D6FF",
            opacity: 0.5,
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: -80,
            right: -60,
            width: 300,
            height: 300,
            borderRadius: 150,
            backgroundColor: "#FFD6E8",
            opacity: 0.45,
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: 150,
            left: 50,
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: "#D6F3FF",
            opacity: 0.35,
          }}
        />
      </View>

      {/* 🪄 Animated Logo */}
      <View className="flex-1 justify-center items-center">
        <Animated.View style={animatedStyle}>
          <Image
            source={thinkChatLogo}
            style={{
              width: 200,
              height: 200,
              resizeMode: "contain",
            }}
          />
        </Animated.View>
      </View>

      {/* 👇 Footer */}
      <Animated.View className="absolute bottom-10 w-full" style={animatedStyle}>
        <View className="justify-center items-center">
          <Text className="text-xs font-bold text-gray-600 opacity-90">
            POWERED BY: {process.env.EXPO_PUBLIC_APP_OWNER || "ThinkChat"}
          </Text>
          <Text className="text-xs font-bold text-gray-600 opacity-90">
            VERSION: {process.env.EXPO_PUBLIC_APP_VERSION || "1.0.0"}
          </Text>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}


