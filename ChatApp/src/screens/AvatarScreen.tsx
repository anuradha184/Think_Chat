


import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { useContext, useState } from "react";
import { useUserRegistration } from "../components/UserContext";
import { validateProfileImage } from "../util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { createNewAccount } from "../api/UserService";
import { AuthContext } from "../components/AuthProvider";

export default function AvatarScreen() {
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const { userData, setUserData } = useUserRegistration();
  const auth = useContext(AuthContext);

  // 📸 Pick from gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]?.uri) {
      setImage(result.assets[0].uri);
      setUserData((prev) => ({
        ...prev,
        profileImage: result.assets[0].uri,
      }));
    }
  };

  const avatars = [
    require("../../assets/avatar/avatar_1.png"),
    require("../../assets/avatar/avatar_2.png"),
    require("../../assets/avatar/avatar_3.png"),
    require("../../assets/avatar/avatar_4.png"),
    require("../../assets/avatar/avatar_5.png"),
    require("../../assets/avatar/avatar_6.png"),
  ];

  // 🧠 Create Account Logic
  const handleCreateAccount = async () => {
    const validProfile = validateProfileImage(
      userData.profileImage
        ? { uri: userData.profileImage, type: "", fileSize: 0 }
        : null
    );

    if (validProfile) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: "Warning",
        textBody: "Please select a profile image or an avatar.",
      });
      return;
    }

    try {
      setLoading(true);
      const response = await createNewAccount(userData);

      if (response.status) {
        const id = response.userId;

        // 🟢 🔥 ADD THIS BLOCK ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
      const imageUrl = response.profileImage; // get URL from backend
      setUserData((prev) => ({
        ...prev,
        profileImage: imageUrl, // store the final image URL
      }));
      // 🟢 🔥 END NEW CODE

        if (auth) {
          // ✅ This automatically triggers your App.tsx flow
          await auth.signUp(String(id));
        }
      } else {
        Toast.show({
          type: ALERT_TYPE.WARNING,
          title: "Warning",
          textBody: response.message,
        });
      }
    } catch (error) {
      console.log("Account creation failed:", error);
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: "Error",
        textBody: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8F6FF]">
      <StatusBar hidden={true} />

      {/* 🎨 Background Circles */}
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

      {/* 🩵 Overlay */}
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(255,255,255,0.5)",
        }}
      />

      {/* 🧩 Content */}
      <View className="flex-1 justify-center items-center p-5">
        {/* Logo */}
        <Image
          source={require("../../assets/thinkchat-logo.jpg")}
          className="h-32 w-32 mb-3"
          style={{ resizeMode: "contain" }}
        />

        <Text className="text-xl font-extrabold text-gray-700 mb-2">
          Choose Your Profile Image
        </Text>
        <Text className="text-sm text-gray-600 mb-6 text-center px-6">
          Upload your photo or select one of our avatars below
        </Text>

        {/* 📸 Image Picker */}
        <Pressable
          className="h-[120] w-[120] rounded-full bg-gray-100 justify-center items-center border-2 border-dashed border-[#6C63FF]"
          onPress={pickImage}
        >
          {image ? (
            <Image
              source={{ uri: image }}
              className="h-[120] w-[120] rounded-full"
            />
          ) : (
            <View className="items-center">
              <Text className="font-bold text-3xl text-[#6C63FF]">+</Text>
              <Text className="font-semibold text-gray-500 mt-1">
                Add Image
              </Text>
            </View>
          )}
        </Pressable>

        <Text className="text-base my-4 text-gray-700 font-semibold">
          Or Select an Avatar
        </Text>

        {/* 🧸 Avatar List */}
        <FlatList
          data={avatars}
          horizontal
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                const uri = Image.resolveAssetSource(item).uri;
                setImage(uri);
                setUserData((prev) => ({
                  ...prev,
                  profileImage: uri,
                }));
              }}
            >
              <Image
                source={item}
                className="h-20 w-20 rounded-full mx-2 border-2 border-[#E4D6FF]"
              />
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingHorizontal: 10 }}
          showsHorizontalScrollIndicator={false}
        />

        {/* 🟣 Create Account Button */}
        <View className="mt-6 w-full px-5">
          <Pressable
            disabled={loading}
            className="h-14 bg-[#6C63FF] items-center justify-center rounded-full shadow-md"
            onPress={handleCreateAccount}
          >
            {loading ? (
              <ActivityIndicator size="large" color="white" />
            ) : (
              <Text className="font-bold text-lg text-white">
                Create Account
              </Text>
            )}
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}


