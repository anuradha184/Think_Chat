





import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useLayoutEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useSingleChat } from "../socket/UseSingleChat";
import { Chat } from "../socket/chat";
import { formatChatTime } from "../util/DateFormatter";
import { useSendChat } from "../socket/UseSendChat";

type SingleChatScreenProps = NativeStackScreenProps<
  RootStack,
  "SingleChatScreen"
>;

export default function SingleChatScreen({ route, navigation }: SingleChatScreenProps) {
  const { chatId, friendName, profileImage } = route.params;
  const singleChat = useSingleChat(chatId);
  const messages = singleChat.messages;
  const friend = singleChat.friend;
  const sendMessage = useSendChat();
  const [input, setInput] = useState("");

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const renderItem = ({ item }: { item: Chat }) => {
    const isMe = item.from.id !== chatId;

    return (
      <View
        className={`my-2 px-4 py-2 max-w-[75%] rounded-2xl ${
          isMe
            ? "self-end bg-[#6C63FF]"
            : "self-start bg-[#EDE7FF]"
        } shadow-sm`}
      >
        <Text className={`${isMe ? "text-white" : "text-gray-800"} text-base`}>
          {item.message}
        </Text>
        <View className="flex-row justify-end items-center mt-1">
          <Text
            className={`italic text-xs me-2 ${
              isMe ? "text-white/80" : "text-gray-600"
            }`}
          >
            {formatChatTime(item.createdAt)}
          </Text>
          {isMe && (
            <Ionicons
              name={
                item.status === "READ"
                  ? "checkmark-done-sharp"
                  : item.status === "DELIVERED"
                  ? "checkmark-done-sharp"
                  : "checkmark"
              }
              size={18}
              color={item.status === "READ" ? "#A2F1FF" : "#E0D4FF"}
            />
          )}
        </View>
      </View>
    );
  };

  const handleSendChat = () => {
    if (!input.trim()) return;
    sendMessage(chatId, input);
    setInput("");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8F6FF]" edges={["right", "bottom", "left"]}>
      <StatusBar hidden={false} />

      {/* 🌸 Background decorations */}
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

      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-transparent">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <Ionicons name="arrow-back-sharp" size={28} color="#6C63FF" />
        </TouchableOpacity>
        <Image
          source={{ uri: profileImage }}
          className="h-12 w-12 rounded-full border border-[#6C63FF]/40"
        />
        <View className="ml-3">
          <Text className="font-bold text-lg text-gray-800">
            {friend ? `${friend.firstName} ${friend.lastName}` : friendName}
          </Text>
          <Text
            className={`italic text-xs font-semibold ${
              friend?.status === "ONLINE" ? "text-green-500" : "text-gray-500"
            }`}
          >
            {friend?.status === "ONLINE"
              ? "Online"
              : `Last seen ${formatChatTime(friend?.updatedAt ?? "")}`}
          </Text>
        </View>
      </View>

      {/* Chat Messages */}
      <KeyboardAvoidingView
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === "android" ? 0 : 60}
        behavior={Platform.OS === "android" ? "padding" : "height"}
      >
        <FlatList
          data={messages}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          inverted
          contentContainerStyle={{ paddingBottom: 10 }}
          className="px-4 flex-1"
        />

        {/* Input bar */}
        <View className="flex-row items-end p-3 bg-[#F8F6FF] border-t border-[#E4D6FF]">
          <TextInput
            value={input}
            onChangeText={setInput}
            multiline
            placeholder="Type a message..."
            placeholderTextColor="#9E9E9E"
            className="flex-1 min-h-14 max-h-32 h-auto px-4 py-2 bg-white rounded-3xl text-base shadow-sm border border-[#DCD3FF]/40"
          />
          <TouchableOpacity
            className="bg-[#6C63FF] w-14 h-14 items-center justify-center rounded-full ml-2 shadow-md"
            onPress={handleSendChat}
          >
            <Ionicons name="send" size={22} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

