



import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useChatList } from "../socket/UseChatList";
import { formatChatTime } from "../util/DateFormatter";
import { Chat } from "../socket/chat";
import { AuthContext } from "../components/AuthProvider";
import AsyncStorage from "@react-native-async-storage/async-storage";

type HomeScreenProps = NativeStackNavigationProp<RootStack, "HomeScreen">;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenProps>();
  const [search, setSearch] = useState("");
  const chatList = useChatList();
  const [isModalVisible, setModalVisible] = useState(false);
  const auth = useContext(AuthContext);
  const [pinnedChats, setPinnedChats] = useState<number[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const storedPins = await AsyncStorage.getItem("pinnedChats");
        if (storedPins) setPinnedChats(JSON.parse(storedPins));
      } catch (error) {
        console.error("Failed to load pinned chats", error);
      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("pinnedChats", JSON.stringify(pinnedChats));
  }, [pinnedChats]);

  const togglePin = (chatId: number) => {
    setPinnedChats((prev) =>
      prev.includes(chatId)
        ? prev.filter((id) => id !== chatId)
        : [...prev, chatId]
    );
  };

  // 🌸 Header
  useLayoutEffect(() => {
    navigation.setOptions({
      header: () => (
        <View
          className={`h-20 bg-[#F8F6FF] justify-center items-center flex-row shadow-sm ${
            Platform.OS === "ios" ? "py-5" : "py-0"
          }`}
        >
          <View className="flex-1 items-start ms-5">
            <Text className="font-extrabold text-2xl text-gray-700">
              ThinkChat
            </Text>
            <Text className="text-xs text-gray-500">Stay connected</Text>
          </View>

          <View className="me-4 flex-row space-x-4 items-center">
            <TouchableOpacity>
              <Ionicons name="camera" size={24} color="#6C63FF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Ionicons name="ellipsis-vertical" size={24} color="#6C63FF" />
            </TouchableOpacity>

            {/* ⚙️ Options Modal */}
            <Modal
              animationType="fade"
              visible={isModalVisible}
              transparent={true}
              onRequestClose={() => setModalVisible(false)}
            >
              <Pressable
                className="flex-1 bg-black/20"
                onPress={() => setModalVisible(false)}
              >
                <Pressable
                  className="absolute top-20 right-5 bg-white rounded-xl shadow-xl p-3 w-52"
                  onPress={(e) => e.stopPropagation()}
                >
                  <TouchableOpacity
                    className="py-3 border-b border-gray-200"
                    onPress={() => {
                      navigation.navigate("SettingScreen");
                      setModalVisible(false);
                    }}
                  >
                    <Text className="font-semibold text-gray-700">Settings</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    className="py-3 border-b border-gray-200"
                    onPress={() => {
                      navigation.navigate("ProfileScreen");
                      setModalVisible(false);
                    }}
                  >
                    <Text className="font-semibold text-gray-700">
                      My Profile
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    className="py-3"
                    onPress={() => {
                      if (auth) auth.signOut();
                    }}
                  >
                    <Text className="font-semibold text-red-600">Log Out</Text>
                  </TouchableOpacity>
                </Pressable>
              </Pressable>
            </Modal>
          </View>
        </View>
      ),
    });
  }, [navigation, isModalVisible]);

  // ✅ Filter & sort pinned chats
  const filteredChats = [...chatList]
    .filter((chat) => {
      return (
        chat.friendName.toLowerCase().includes(search.toLowerCase()) ||
        chat.lastMessage.toLowerCase().includes(search.toLowerCase())
      );
    })
    .sort((a, b) => {
      const aPinned = pinnedChats.includes(a.friendId);
      const bPinned = pinnedChats.includes(b.friendId);
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;
      return (
        new Date(b.lastTimeStamp).getTime() -
        new Date(a.lastTimeStamp).getTime()
      );
    });

  // ✅ Render each chat item
  const renderItem = ({ item }: { item: Chat }) => {
    const isPinned = pinnedChats.includes(item.friendId);
    return (
      <TouchableOpacity
        className="flex-row items-center bg-white rounded-2xl shadow-sm mx-3 my-1.5 p-3 border border-gray-100"
        onPress={() => {
          navigation.navigate("SingleChatScreen", {
            chatId: Number(item.friendId),
            friendName: item.friendName,
            lastSeenTime: formatChatTime(item.lastTimeStamp),
            profileImage:
              item.profileImage && item.profileImage.trim() !== ""
                ? item.profileImage
                : `http://localhost:8080/ChatApp/profile-images/${item.friendId}/profile1.png`,
          });
        }}
        onLongPress={() => togglePin(item.friendId)}
      >
        {/* 🖼️ Profile image */}
        <View className="h-14 w-14 rounded-full border border-gray-300 justify-center items-center bg-[#F8F6FF]">
          <Image
            source={{
              uri:
                item.profileImage && item.profileImage.trim() !== ""
                  ? item.profileImage
                  : `http://localhost:8080/ChatApp/profile-images/${item.friendId}/profile1.png`,
            }}
            className="h-14 w-14 rounded-full bg-gray-100"
          />
        </View>

        <View className="flex-1 ms-3">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center flex-1">
              <Text
                className="font-semibold text-lg text-gray-700"
                numberOfLines={1}
              >
                {item.friendName}
              </Text>
              {isPinned && (
                <Ionicons
                  name="pin-sharp"
                  size={18}
                  color="#ff6600"
                  style={{ marginLeft: 5 }}
                />
              )}
            </View>
            <Text className="text-xs text-gray-500">
              {formatChatTime(item.lastTimeStamp)}
            </Text>
          </View>

          <View className="flex-row justify-between items-center">
            <Text
              className="text-gray-500 text-sm flex-1"
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {item.lastMessage}
            </Text>
            {item.unreadCount > 0 && (
              <View className="bg-[#6C63FF] rounded-full px-2 py-1 ms-2">
                <Text className="text-white text-xs font-bold">
                  {item.unreadCount}
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView
      className="flex-1 bg-[#F8F6FF]"
      edges={["right", "bottom", "left"]}
    >
      <StatusBar barStyle="dark-content" />

      {/* 🔍 Search bar */}
      <View className="flex-row items-center mx-4 mt-4 bg-white border border-gray-200 rounded-full shadow-sm px-3 h-14">
        <Ionicons name="search" size={20} color="#6C63FF" />
        <TextInput
          className="flex-1 text-base ps-2 text-gray-700"
          placeholder="Search chats..."
          placeholderTextColor="#A0A0A0"
          value={search}
          onChangeText={(text) => setSearch(text)}
        />
      </View>

      {/* 💬 Chat List */}
      <FlatList
        data={filteredChats}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
        keyExtractor={(item) => item.friendId.toString()}
      />

      {/* 🟣 Floating new chat button */}
      <TouchableOpacity
        className="absolute bottom-16 right-8 bg-[#6C63FF] h-16 w-16 rounded-full justify-center items-center shadow-md"
        onPress={() => navigation.navigate("NewChatScreen")}
      >
        <Ionicons name="chatbubble-ellipses" size={28} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

