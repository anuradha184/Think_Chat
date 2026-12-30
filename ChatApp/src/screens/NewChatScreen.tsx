


import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useLayoutEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import {
  FlatList,
  Image,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { User } from "../socket/chat";
import { useUserList } from "../socket/UseUserList";

type NewChatScreenProp = NativeStackNavigationProp<RootStack, "NewChatScreen">;

export default function NewChatScreen() {
  const navigation = useNavigation<NewChatScreenProp>();
  const [search, setSearch] = useState("");
  const users = useUserList();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const renderItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      className="flex-row items-center px-4 py-3 bg-white/80 rounded-3xl my-1 mx-2 shadow-sm"
      onPress={() => {
        navigation.replace("SingleChatScreen", {
          chatId: item.id,
          friendName: `${item.firstName} ${item.lastName}`,
          lastSeenTime: item.updatedAt,
          profileImage: item.profileImage
            ? item.profileImage
            : `https://ui-avatars.com/api/?name=${item.firstName}+${item.lastName}&background=random`,
        });
      }}
    >
      {/* 👤 Profile */}
      <View className="h-14 w-14 rounded-full border-2 border-[#6C63FF] justify-center items-center bg-white">
        {item.profileImage ? (
          <Image
            source={{ uri: item.profileImage }}
            className="h-14 w-14 rounded-full"
          />
        ) : (
          <Image
            source={{
              uri: `https://ui-avatars.com/api/?name=${item.firstName}+${item.lastName}&background=random`,
            }}
            className="h-14 w-14 rounded-full"
          />
        )}
      </View>

      {/* 📝 User Info */}
      <View className="flex-col flex-1 ms-3">
        <Text className="font-bold text-lg text-gray-800">
          {item.firstName} {item.lastName}
        </Text>
        <Text className="text-sm text-gray-500 italic">
          {item.status === "ACTIVE"
            ? "Already in Friend List; Message Now"
            : "Hey there! I’m using ThinkChat 💬"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const filteredUsers = [...users]
    .filter((user) => {
      return (
        user.firstName.toLowerCase().includes(search.toLowerCase()) ||
        user.lastName.toLowerCase().includes(search.toLowerCase()) ||
        user.contactNo.includes(search)
      );
    })
    .sort((a, b) => a.firstName.localeCompare(b.firstName));

  return (
    <SafeAreaView className="flex-1 bg-[#F8F6FF]">
      <StatusBar hidden={false} />

      {/* 🌸 Background pastel circles (same as Splash / Home / Signup) */}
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
      </View>

      {/* 🩵 Semi-transparent overlay */}
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(255,255,255,0.6)",
        }}
      />

      {/* Header */}
      <View className="flex-row items-center justify-between px-5 py-4 mt-5">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="flex-row items-center"
        >
          <Ionicons name="arrow-back-sharp" size={26} color="#6C63FF" />
          <Text className="ml-2 font-extrabold text-lg text-gray-700">
            Select Contact
          </Text>
        </TouchableOpacity>
        <Text className="text-sm font-semibold text-gray-500">
          {users.length} contacts
        </Text>
      </View>

      {/* 🔍 Search bar */}
      <View className="flex-row items-center mx-5 bg-white rounded-full shadow-sm px-4 h-14 border border-[#6C63FF]/40">
        <Ionicons name="search" size={20} color="#6C63FF" />
        <TextInput
          className="flex-1 ps-2 text-base font-semibold text-gray-700"
          placeholder="Search for contacts..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={(text) => setSearch(text)}
        />
      </View>

      {/* ➕ New Contact Button */}
      <View className="flex-row items-center mx-5 mt-5 bg-white rounded-3xl shadow-sm px-4 py-3 border-l-4 border-[#6C63FF]">
        <TouchableOpacity
          className="flex-row items-center"
          onPress={() => navigation.navigate("NewContactScreen")}
        >
          <View className="bg-[#6C63FF] w-12 h-12 rounded-full items-center justify-center">
            <Feather name="user-plus" size={22} color="white" />
          </View>
          <Text className="ml-4 text-lg font-bold text-gray-800">
            Add New Contact
          </Text>
        </TouchableOpacity>
      </View>

      {/* 📋 Contact List */}
      <FlatList
        className="mt-3"
        data={filteredUsers}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </SafeAreaView>
  );
}
