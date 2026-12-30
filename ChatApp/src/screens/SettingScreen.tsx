


import {
  Text,
  TouchableOpacity,
  View,
  Switch,
  ScrollView,
  StatusBar,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLayoutEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { ThemeOption, useTheme } from "../theme/ThemeProvider";

const options: ThemeOption[] = ["light", "dark", "system"];

type SettingScreenProp = NativeStackNavigationProp<RootStack, "SettingScreen">;

export default function SettingScreen() {
  const navigation = useNavigation<SettingScreenProp>();
  const { preference, applied, setPreference } = useTheme();

  const [enableNotifications, setEnableNotifications] = useState(true);
  const [showLastSeen, setShowLastSeen] = useState(true);
  const [showProfilePhoto, setShowProfilePhoto] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Settings ⚙️",
      headerStyle: {
        backgroundColor: applied === "dark" ? "#0D0D0D" : "#F8F6FF",
      },
      headerTintColor: applied === "dark" ? "#fff" : "#000",
    });
  }, [navigation, applied]);

  const thinkChatLogo = require("../../assets/thinkchat-logo.jpg");

  return (
    <SafeAreaView
      className={`flex-1 ${
        applied === "dark" ? "bg-black" : "bg-[#F8F6FF]"
      } relative`}
    >
      <StatusBar
        barStyle={applied === "dark" ? "light-content" : "dark-content"}
      />

      {/* 🌸 Background bubbles like SplashScreen */}
      <View className="absolute w-full h-full">
        <View
          style={{
            position: "absolute",
            top: -100,
            left: -60,
            width: 250,
            height: 250,
            borderRadius: 125,
            backgroundColor: "#E4D6FF",
            opacity: 0.4,
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: -90,
            right: -70,
            width: 300,
            height: 300,
            borderRadius: 150,
            backgroundColor: "#FFD6E8",
            opacity: 0.4,
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: 160,
            left: 40,
            width: 130,
            height: 130,
            borderRadius: 65,
            backgroundColor: "#C8F0FF",
            opacity: 0.35,
          }}
        />
      </View>

      {/* 🩶 Soft overlay to balance */}
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor:
            applied === "dark"
              ? "rgba(0,0,0,0.55)"
              : "rgba(255,255,255,0.6)",
        }}
      />

      {/* 🪄 Header with logo */}
      <View className="items-center mt-3 mb-2">
        <Image
          source={thinkChatLogo}
          style={{ width: 90, height: 90, resizeMode: "contain" }}
        />
        <Text
          className={`text-lg font-bold ${
            applied === "dark" ? "text-white" : "text-slate-800"
          }`}
        >
          ThinkChat Settings
        </Text>
      </View>

      {/* ⚙️ Scrollable Settings */}
      <ScrollView className="flex-1 px-5 pb-5 mt-2">
        {/* Appearance */}
        <Text
          className={`font-bold text-lg mb-2 ${
            applied === "dark" ? "text-white" : "text-slate-900"
          }`}
        >
          Appearance
        </Text>
        <View className="flex-row mb-6">
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              className={`py-2 px-5 rounded-full mr-3 shadow ${
                preference === option ? "bg-[#6C63FF]" : "bg-gray-200"
              }`}
              onPress={() => setPreference(option)}
            >
              <Text
                className={`text-center font-semibold ${
                  preference === option ? "text-white" : "text-gray-700"
                }`}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Account */}
        <Text
          className={`font-bold text-lg mb-2 ${
            applied === "dark" ? "text-white" : "text-slate-900"
          }`}
        >
          Account
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("EditProfile" as never)}
          className="flex-row justify-between items-center bg-white/80 dark:bg-neutral-900/80 p-4 rounded-2xl mb-4 shadow"
        >
          <Text className="text-gray-900 dark:text-gray-100 font-medium">
            Edit Profile
          </Text>
          <Text className="text-[#6C63FF] font-semibold">{">"}</Text>
        </TouchableOpacity>

        {/* Notifications */}
        <Text
          className={`font-bold text-lg mb-2 ${
            applied === "dark" ? "text-white" : "text-slate-900"
          }`}
        >
          Notifications
        </Text>
        <View className="flex-row justify-between items-center bg-white/80 dark:bg-neutral-900/80 p-4 rounded-2xl mb-4 shadow">
          <Text className="text-gray-900 dark:text-gray-100 font-medium">
            Enable Notifications
          </Text>
          <Switch
            value={enableNotifications}
            onValueChange={setEnableNotifications}
            trackColor={{ false: "#ccc", true: "#6C63FF" }}
            thumbColor={enableNotifications ? "#fff" : "#f4f3f4"}
          />
        </View>

        {/* Privacy */}
        <Text
          className={`font-bold text-lg mb-2 ${
            applied === "dark" ? "text-white" : "text-slate-900"
          }`}
        >
          Privacy
        </Text>
        <View className="flex-row justify-between items-center bg-white/80 dark:bg-neutral-900/80 p-4 rounded-2xl mb-4 shadow">
          <Text className="text-gray-900 dark:text-gray-100 font-medium">
            Show Last Seen
          </Text>
          <Switch
            value={showLastSeen}
            onValueChange={setShowLastSeen}
            trackColor={{ false: "#ccc", true: "#6C63FF" }}
            thumbColor={showLastSeen ? "#fff" : "#f4f3f4"}
          />
        </View>

        <View className="flex-row justify-between items-center bg-white/80 dark:bg-neutral-900/80 p-4 rounded-2xl mb-8 shadow">
          <Text className="text-gray-900 dark:text-gray-100 font-medium">
            Show Profile Photo
          </Text>
          <Switch
            value={showProfilePhoto}
            onValueChange={setShowProfilePhoto}
            trackColor={{ false: "#ccc", true: "#6C63FF" }}
            thumbColor={showProfilePhoto ? "#fff" : "#f4f3f4"}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}





