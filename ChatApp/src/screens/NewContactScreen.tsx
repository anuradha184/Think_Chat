



import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { AntDesign, Feather, Ionicons } from "@expo/vector-icons";
import { FloatingLabelInput } from "react-native-floating-label-input";
import CountryPicker, {
  Country,
  CountryCode,
} from "react-native-country-picker-modal";
import {
  validateCountryCode,
  validateFirstName,
  validateLastName,
  validatePhoneNo,
} from "../util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { useSendNewContact } from "../socket/UseSendNewContact";

type NewContactScreenProp = NativeStackNavigationProp<
  RootStack,
  "NewContactScreen"
>;

export default function NewContactScreen() {
  const navigation = useNavigation<NewContactScreenProp>();

  const [countryCode, setCountryCode] = useState<CountryCode>("LK");
  const [country, setCountry] = useState<Country | null>(null);
  const [show, setShow] = useState<boolean>(false);
  const [callingCode, setCallingCode] = useState("+94");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNo, setPhoneNo] = useState("");

  const newContact = useSendNewContact();
  const sendNewContact = newContact.sendNewContact;

  const sendData = () => {
    sendNewContact({
      id: 0,
      firstName,
      lastName,
      countryCode: callingCode,
      contactNo: phoneNo,
      createdAt: "",
      updatedAt: "",
      status: "",
    });
    setFirstName("");
    setLastName("");
    setCallingCode("+94");
    setPhoneNo("");
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  return (
    <SafeAreaView className="flex-1 bg-[#F8F6FF]">
      <StatusBar hidden={false} />

      {/* 🌸 Background decorations */}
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

      <View className="flex-row items-center justify-between px-5 pt-5">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="flex-row items-center"
        >
          <Ionicons name="arrow-back-sharp" size={26} color="#6C63FF" />
          <Text className="ml-2 font-extrabold text-lg text-gray-700">
            New Contact
          </Text>
        </TouchableOpacity>
      </View>

      {/* 🌿 Input Form */}
      <View className="flex-1 px-6 mt-6">
        {/* First Name */}
        <View className="flex-row items-center bg-white rounded-3xl shadow-sm px-4 mb-4 border border-[#6C63FF]/30">
          <Feather name="user" size={22} color="#6C63FF" />
          <View className="flex-1 h-14 ps-3">
            <FloatingLabelInput
              label="First Name"
              value={firstName}
              onChangeText={(text) => setFirstName(text)}
            />
          </View>
        </View>

        {/* Last Name */}
        <View className="flex-row items-center bg-white rounded-3xl shadow-sm px-4 mb-4 border border-[#6C63FF]/30">
          <Feather name="user" size={22} color="#6C63FF" />
          <View className="flex-1 h-14 ps-3">
            <FloatingLabelInput
              label="Last Name"
              value={lastName}
              onChangeText={(text) => setLastName(text)}
            />
          </View>
        </View>

        {/* Country Picker */}
        <View className="flex-row items-center bg-white rounded-3xl shadow-sm px-4 mb-4 border border-[#6C63FF]/30 h-14">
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
          <AntDesign name="caret-down" size={18} color="#6C63FF" />
        </View>

        {/* Phone Number */}
        <View className="flex-row items-center bg-white rounded-3xl shadow-sm px-4 mb-6 border border-[#6C63FF]/30">
          <Feather name="phone" size={22} color="#6C63FF" />
          <View className="flex-row items-center flex-1 ps-2">
            <View className="w-[25%]">
              <FloatingLabelInput
                label=""
                editable={false}
                value={country ? `+${country.callingCode}` : callingCode}
                onChangeText={(text) => setCallingCode(text)}
              />
            </View>
            <View className="flex-1 ps-2">
              <FloatingLabelInput
                label="Phone Number"
                inputMode="tel"
                value={phoneNo}
                onChangeText={(text) => setPhoneNo(text)}
              />
            </View>
          </View>
        </View>

        {/* Save Button */}
        <View className="mt-10">
          <Pressable
            className="bg-[#6C63FF] h-14 items-center justify-center rounded-full shadow-md"
            onPress={() => {
              const firstNameValid = validateFirstName(firstName);
              const lastNameValid = validateLastName(lastName);
              const countryCodeValid = validateCountryCode(callingCode);
              const phoneNoValid = validatePhoneNo(phoneNo);

              if (firstNameValid) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: firstNameValid,
                });
              } else if (lastNameValid) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: lastNameValid,
                });
              } else if (countryCodeValid) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: countryCodeValid,
                });
              } else if (phoneNoValid) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: phoneNoValid,
                });
              } else {
                sendData();
                Toast.show({
                  type: ALERT_TYPE.SUCCESS,
                  title: "Success",
                  textBody: "New contact saved successfully 💜",
                });
              }
            }}
          >
            <Text className="font-bold text-lg text-white">Save Contact</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

