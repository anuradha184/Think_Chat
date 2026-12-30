


import { AntDesign } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  View,
} from "react-native";
import CountryPicker, {
  Country,
  CountryCode,
} from "react-native-country-picker-modal";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useUserRegistration } from "../components/UserContext";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { validateCountryCode, validatePhoneNo } from "../util/Validation";

type ContactProps = NativeStackNavigationProp<RootStack, "ContactScreen">;

export default function ContactScreen() {
  const navigation = useNavigation<ContactProps>();
  const [countryCode, setCountryCode] = useState<CountryCode>("LK");
  const [country, setCountry] = useState<Country | null>(null);
  const [show, setShow] = useState<boolean>(false);
  const [callingCode, setCallingCode] = useState("+94");
  const [phoneNo, setPhoneNo] = useState("");
  const { userData, setUserData } = useUserRegistration();

  return (
    <SafeAreaView className="flex-1 bg-[#F8F6FF]">
      <StatusBar hidden={true} />

      {/* 🌸 Soft pastel circles for background consistency */}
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

      {/* 🩶 Light overlay for softness */}
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(255,255,255,0.6)",
        }}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "android" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
        className="flex-1 justify-center items-center px-6"
      >
        {/* 🪄 ThinkChat logo */}
        <Image
          source={require("../../assets/thinkchat-logo.jpg")}
          className="h-32 w-32 mb-3"
          style={{ resizeMode: "contain" }}
        />

        {/* 💬 Description */}
        <Text className="text-base text-center font-semibold text-gray-700 px-5 mb-6">
          We use your contact number to help you connect with friends who are
          already on ThinkChat. Your information always stays private.
        </Text>

        {/* 🌍 Country selector */}
        <View className="w-full mb-3">
          <Pressable
            className="flex-row items-center justify-between border-2 border-[#6C63FF] rounded-full px-4 h-14 bg-white shadow-sm"
            onPress={() => setShow(true)}
          >
            <CountryPicker
              countryCode={countryCode}
              withFilter
              withFlag
              withCountryNameButton
              withCallingCode
              visible={show}
              onClose={() => setShow(false)}
              onSelect={(c) => {
                setCountryCode(c.cca2);
                setCountry(c);
                setShow(false);
              }}
            />
            <AntDesign name="caret-down" size={16} color="#6C63FF" />
          </Pressable>
        </View>

        {/* 📱 Phone input */}
        <View className="flex-row justify-center items-center w-full mb-6">
          <View className="flex-row items-center bg-white border-2 border-[#6C63FF] rounded-full px-4 h-14 flex-1 shadow-sm">
            <TextInput
              inputMode="tel"
              className="flex-[0.3] text-lg font-bold text-gray-700"
              placeholder="+94"
              editable={false}
              value={country ? `+${country.callingCode}` : callingCode}
              onChangeText={(text) => setCallingCode(text)}
            />
            <TextInput
              inputMode="tel"
              className="flex-[0.7] text-lg font-semibold text-gray-700 ps-3"
              placeholder="77 #### ###"
              value={phoneNo}
              onChangeText={(text) => setPhoneNo(text)}
            />
          </View>
        </View>

        {/* 🟣 Next button */}
        <Pressable
          className="bg-[#6C63FF] h-14 w-full rounded-full justify-center items-center shadow-md"
          onPress={() => {
            const validCountryCode = validateCountryCode(callingCode);
            const validPhoneNo = validatePhoneNo(phoneNo);

            if (validCountryCode) {
              Toast.show({
                type: ALERT_TYPE.WARNING,
                title: "Warning",
                textBody: validCountryCode,
              });
            } else if (validPhoneNo) {
              Toast.show({
                type: ALERT_TYPE.WARNING,
                title: "Warning",
                textBody: validPhoneNo,
              });
            } else {
              setUserData((prev) => ({
                ...prev,
                countryCode: country ? `+${country.callingCode}` : callingCode,
                contactNo: phoneNo,
              }));
              navigation.replace("AvatarScreen");
            }
          }}
        >
          <Text className="text-white font-bold text-lg">Next</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
