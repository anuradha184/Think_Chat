



import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import { useState } from "react";
import { FloatingLabelInput } from "react-native-floating-label-input";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useUserRegistration } from "../components/UserContext";
import { validateFirstName, validateLastName } from "../util/Validation";

type Props = NativeStackNavigationProp<RootStack, "SignUpScreen">;

export default function SignUpScreen() {
  const navigation = useNavigation<Props>();
  const { userData, setUserData } = useUserRegistration();

  const thinkChatLogo = require("../../assets/thinkchat-logo.jpg");

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "android" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
      className="flex-1"
    >
      <SafeAreaView className="flex-1 bg-[#F8F6FF] justify-center items-center relative">
        <StatusBar hidden={true} />

        {/* 🌸 Background Circles — same style as splash */}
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

        {/* 🩶 Soft overlay for balance */}
        <View
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255,255,255,0.6)",
          }}
        />

        {/* 🪄 Logo */}
        <Image
          source={thinkChatLogo}
          style={{
            width: 140,
            height: 140,
            resizeMode: "contain",
            marginBottom: 20,
          }}
        />

        {/* 👋 Title */}
        <Text className="text-xl font-extrabold text-slate-700 mb-2">
          Welcome to ThinkChat
        </Text>
        <Text className="text-sm text-slate-600 mb-8 px-8 text-center">
          Create your account and start your first conversation today!
        </Text>

        {/* 🧾 Input Fields */}
        <View className="w-11/12">
          <View className="my-2">
            <FloatingLabelInput
              label={"Enter Your First Name"}
              value={userData.firstName}
              onChangeText={(text) => {
                setUserData((prev) => ({
                  ...prev,
                  firstName: text,
                }));
              }}
            />
          </View>
          <View className="my-2">
            <FloatingLabelInput
              label={"Enter Your Last Name"}
              value={userData.lastName}
              onChangeText={(text) => {
                setUserData((prev) => ({
                  ...prev,
                  lastName: text,
                }));
              }}
            />
          </View>
        </View>

        {/* 🌈 Buttons Section */}
        <View className="mt-8 w-11/12 items-center">
          {/* ✅ UPDATED "Next" BUTTON */}
          {/* ⬇️⬇️ CHANGE starts here */}
          <Pressable
            className="w-full h-14 bg-[#6C63FF] rounded-full shadow-lg justify-center items-center active:opacity-90"
            onPress={() => {
              let validFirstName = validateFirstName(userData.firstName);
              let validLastName = validateLastName(userData.lastName);
              if (validFirstName) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: validFirstName,
                });
              } else if (validLastName) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: validLastName,
                });
              } else {
                navigation.navigate("ContactScreen");
              }
            }}
          >
            <Text className="text-white font-bold text-lg tracking-wide">
              Next →
            </Text>
          </Pressable>
          {/* ⬆️⬆️ CHANGE ends here */}

          {/* ✳️ Sign In Text Link */}
          {/* ⬇️⬇️ ADD this improved Sign-In design */}
          <View className="flex-row justify-center items-center mt-6">
            <Text className="text-slate-500 dark:text-slate-400 text-base">
              Already have an account?
            </Text>
            <Pressable
              onPress={() => navigation.navigate("SignInScreen")}
              className="ml-1"
            >
              <Text className="text-[#6C63FF] font-bold underline text-base">
                Sign In
              </Text>
            </Pressable>
          </View>
          {/* ⬆️⬆️ ADD ends here */}
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}







