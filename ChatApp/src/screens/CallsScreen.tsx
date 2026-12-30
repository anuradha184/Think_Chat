

import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";

const dummyCalls = [
  {
    id: "1",
    name: "Dinithi Saumya",
    type: "incoming",
    time: "Today, 10:42 AM",
    profileImage:
      "https://ui-avatars.com/api/?name=Dinithi+Saumya&background=random",
  },
  {
    id: "2",
    name: "Sansala Nirmani",
    type: "outgoing",
    time: "Yesterday, 8:25 PM",
    profileImage:
      "https://ui-avatars.com/api/?name=Sansala+Nirmani&background=random",
  },
  {
    id: "3",
    name: "Nilmini Iddamalgoda",
    type: "missed",
    time: "Yesterday, 6:10 PM",
    profileImage:
      "https://ui-avatars.com/api/?name=Nilmini+Iddamalgoda&background=random",
  },
];

export default function CallsScreen() {
  const renderItem = ({ item }: any) => {
    const iconColor =
      item.type === "missed"
        ? "#FF3B30"
        : item.type === "incoming"
        ? "#34C759"
        : "#6C63FF";

    // Use Feather icons for arrows
    const iconName =
      item.type === "incoming"
        ? "arrow-down-left"
        : item.type === "missed"
        ? "arrow-down"
        : "arrow-up-right";

    return (
      <View style={styles.callItem}>
        <View style={styles.leftSection}>
          <Image source={{ uri: item.profileImage }} style={styles.avatar} />
          <View>
            <Text style={styles.name}>{item.name}</Text>
            <View style={styles.callDetails}>
              <Feather name={iconName} size={16} color={iconColor} />
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.callButton}>
          <Ionicons name="call-outline" size={22} color="#6C63FF" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Recent Calls</Text>
      <FlatList
        data={dummyCalls}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6FF", // same soft background
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#3E3A6E",
    marginTop: 20,
    marginBottom: 10,
  },
  callItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    marginVertical: 6,
    borderRadius: 18,
    shadowColor: "#6C63FF",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
    justifyContent: "space-between",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    height: 55,
    width: 55,
    borderRadius: 30,
    backgroundColor: "#E4D6FF",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2E2B5F",
  },
  callDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  time: {
    fontSize: 14,
    color: "#6E6A95",
  },
  callButton: {
    backgroundColor: "rgba(108,99,255,0.1)",
    padding: 10,
    borderRadius: 50,
  },
});
