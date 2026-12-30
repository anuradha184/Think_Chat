


import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function StatusScreen() {
  const [refreshing, setRefreshing] = useState(false);

  // Dummy example data — you can replace this with DB data later
  const dummyStatuses = [
    {
      id: 1,
      name: "Anuradha Prasadanie",
      time: "Today, 7:30 AM",
      profileImage:
        "https://ui-avatars.com/api/?name=Anuradha+Prasadanie&background=6C63FF&color=fff",
    },
    {
      id: 2,
      name: "Chamidi Kaushala",
      time: "Today, 6:15 AM",
      profileImage:
        "https://ui-avatars.com/api/?name=Chamidi+Kaushala&background=random",
    },
    {
      id: 3,
      name: "Dinithi Saumya",
      time: "Yesterday, 9:45 PM",
      profileImage:
        "https://ui-avatars.com/api/?name=Dinithi+Saumya&background=random",
    },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200); // mock refresh
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Status</Text>
        <Ionicons name="ellipsis-vertical" size={22} color="#444" />
      </View>

      {/* My Status */}
      <TouchableOpacity style={styles.myStatusContainer}>
        <View style={styles.myAvatarWrapper}>
          <Image
            source={{
              uri: "https://ui-avatars.com/api/?name=You&background=6C63FF&color=fff",
            }}
            style={styles.myAvatar}
          />
          <View style={styles.addIcon}>
            <Ionicons name="add" size={18} color="white" />
          </View>
        </View>
        <View>
          <Text style={styles.myStatusTitle}>My Status</Text>
          <Text style={styles.myStatusSub}>Tap to add status update</Text>
        </View>
      </TouchableOpacity>

      {/* Recent Updates */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent updates</Text>
      </View>

      <FlatList
        data={dummyStatuses}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.statusContainer}>
            <View style={styles.avatarContainer}>
              <Image source={{ uri: item.profileImage }} style={styles.avatar} />
              <View style={styles.greenRing} />
            </View>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6FF",
    paddingHorizontal: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#6C63FF",
  },
  myStatusContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  myAvatarWrapper: {
    position: "relative",
    marginRight: 15,
  },
  myAvatar: {
    width: 55,
    height: 55,
    borderRadius: 50,
  },
  addIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#6C63FF",
    borderRadius: 12,
    padding: 2,
  },
  myStatusTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#333",
  },
  myStatusSub: {
    fontSize: 14,
    color: "#888",
  },
  sectionHeader: {
    marginTop: 20,
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#6C63FF",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },
  avatarContainer: {
    position: "relative",
    marginRight: 15,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 50,
  },
  greenRing: {
    position: "absolute",
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderWidth: 2,
    borderColor: "#6C63FF",
    borderRadius: 60,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },
  time: {
    fontSize: 13,
    color: "#777",
  },
});

