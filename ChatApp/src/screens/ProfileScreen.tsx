


import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image, Text, TouchableOpacity, View, StatusBar } from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useContext, useLayoutEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useUserProfile } from "../socket/UseUserProfile";
import { uploadProfileImage } from "../api/UserService";
import { AuthContext } from "../components/AuthProvider";

type ProfileScreenProp = NativeStackNavigationProp<RootStack, "ProfileScreen">;

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileScreenProp>();
  const userProfile = useUserProfile();
  const [image, setImage] = useState<string | null>(null);
  const auth = useContext(AuthContext);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      uploadProfileImage(String(auth ? auth.userId : 0), result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8F6FF]">
      <StatusBar hidden={true} />

      {/* 🌸 Soft pastel background circles (same theme as Splash, SignUp, Avatar) */}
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
            opacity: 0.45,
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

      {/* 🩵 Overlay for brightness */}
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(255,255,255,0.6)",
        }}
      />

      <View className="flex-1 items-center justify-start px-5 pt-10">
        {/* 🪄 Profile Header */}
        <View className="items-center mb-6">
          <Image
            source={require("../../assets/thinkchat-logo.jpg")}
            className="h-24 w-24 mb-2"
            style={{ resizeMode: "contain" }}
          />
          <Text className="text-2xl font-extrabold text-gray-700">
            My Profile
          </Text>
        </View>

        {/* 👤 Profile Image */}
        <View className="items-center mb-4">
          {image ? (
            <Image
              className="w-40 h-40 rounded-full border-4 border-[#6C63FF]"
              source={{ uri: image }}
            />
          ) : (
            <Image
              className="w-40 h-40 rounded-full border-4 border-[#6C63FF]"
              source={{ uri: userProfile?.profileImage }}
            />
          )}
        </View>

        {/* ✏️ Edit button */}
        <TouchableOpacity
          className="bg-[#6C63FF] px-8 py-3 rounded-full shadow-md mb-8"
          onPress={pickImage}
        >
          <Text className="text-white font-bold text-lg">Change Photo</Text>
        </TouchableOpacity>

        {/* 📋 User Info Section */}
        <View className="bg-white w-full rounded-3xl p-5 shadow-md mb-4">
          <View className="flex-row items-center mb-3">
            <Feather name="user" size={22} color="#6C63FF" />
            <Text className="text-gray-700 font-semibold text-base ml-2">
              Name
            </Text>
          </View>
          <Text className="text-gray-800 text-lg font-bold ml-1">
            {userProfile?.firstName} {userProfile?.lastName}
          </Text>
        </View>

        <View className="bg-white w-full rounded-3xl p-5 shadow-md mb-4">
          <View className="flex-row items-center mb-3">
            <Feather name="phone" size={22} color="#6C63FF" />
            <Text className="text-gray-700 font-semibold text-base ml-2">
              Phone
            </Text>
          </View>
          <Text className="text-gray-800 text-lg font-bold ml-1">
            {userProfile?.countryCode} {userProfile?.contactNo}
          </Text>
        </View>

        {/* 🔙 Back button */}
        <TouchableOpacity
          className="mt-3"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-[#6C63FF] font-semibold text-base">
            ← Back to Home
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
