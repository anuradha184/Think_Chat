



import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ChatsScreen from "./ChatsScreen";
import StatusScreen from "./StatusScreen";
import CallsScreen from "./CallsScreen";
import { Ionicons } from "@expo/vector-icons";
import { View, TouchableOpacity, Platform, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";

const Tabs = createBottomTabNavigator();

export default function HomeTabs() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStack>>();

  return (
    <>
      <Tabs.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: true,
          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: "700",
            marginBottom: 5,
          },
          tabBarActiveTintColor: "#6C63FF",
          tabBarInactiveTintColor: "#9E9E9E",
          tabBarStyle: {
            height: 80,
            backgroundColor: "#F8F6FF",
            borderTopWidth: 0,
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
            position: "absolute",
            bottom: Platform.OS === "ios" ? 10 : 5,
            left: 10,
            right: 10,
            elevation: 10,
            shadowColor: "#6C63FF",
            shadowOpacity: 0.15,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: -2 },
          },
          tabBarIcon: ({ color, focused }) => {
            let iconName: any = "chatbubbles";
            if (route.name === "Chats") iconName = "chatbubbles";
            else if (route.name === "Status") iconName = "hourglass";
            else if (route.name === "Calls") iconName = "call";

            return (
              <View
                style={{
                  backgroundColor: focused
                    ? "rgba(108,99,255,0.12)"
                    : "transparent",
                  padding: 10,
                  borderRadius: 20,
                }}
              >
                <Ionicons name={iconName} size={26} color={color} />
              </View>
            );
          },
        })}
      >
        <Tabs.Screen name="Chats" component={ChatsScreen} />
        <Tabs.Screen name="Status" component={StatusScreen} />
        <Tabs.Screen name="Calls" component={CallsScreen} />
      </Tabs.Navigator>

      {/* 💬 Floating Button above the tab bar */}
      <TouchableOpacity
        style={styles.fabButton}
        onPress={() => navigation.navigate("NewChatScreen")}
      >
        <Ionicons name="chatbubble-ellipses" size={30} color="white" />
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  fabButton: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 100 : 95, // 🆙 Raised higher above tab bar
    right: 30, // 👈 stays on right corner
    backgroundColor: "#6C63FF",
    width: 65,
    height: 65,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
    shadowColor: "#6C63FF",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
});
