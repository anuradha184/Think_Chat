


import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  View,
  ActivityIndicator,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useContext } from "react";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { useTheme } from "../theme/ThemeProvider";
import CountryPicker, { Country, CountryCode } from "react-native-country-picker-modal";
import { signInUser } from "../api/UserService";
import { AuthContext } from "../components/AuthProvider";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";

type SignUpScreenNavigationProp = NativeStackNavigationProp<RootStack, "SignInScreen">;

export default function SignInScreen() {
  const navigation = useNavigation<SignUpScreenNavigationProp>();

  const { applied } = useTheme();
  const auth = useContext(AuthContext);
  const [countryCode, setCountryCode] = useState<CountryCode>("LK");
  const [country, setCountry] = useState<Country | null>(null);
  const [phoneNo, setPhoneNo] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!phoneNo) {
      Toast.show({ type: ALERT_TYPE.WARNING, title: "Warning", textBody: "Enter your phone number" });
      return;
    }
    try {
      setLoading(true);
      // const response = await signInUser(country ? +${country.callingCode} : "+94", phoneNo);

      const response = await signInUser(
      country ? `+${country.callingCode}` : "+94",
      phoneNo
    );
      if (response.status) {
        await auth?.signUp(String(response.userId));
      } else {
        Toast.show({ type: ALERT_TYPE.WARNING, title: "Warning", textBody: response.message });
      }
    } catch (err) {
      Toast.show({ type: ALERT_TYPE.DANGER, title: "Error", textBody: "Unable to sign in" });
    } finally {
      setLoading(false);
    }
  };

   
  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar hidden={true} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "android" ? "padding" : "height"}
        keyboardVerticalOffset={100}
        className="flex-1 items-center justify-center px-5"
      >
        {/* ✅ ADD LOGO HERE */}
        <Image
          source={require("../../assets/thinkchat-logo.jpg")} // ← replace with your logo path
          className="w-32 h-32 mb-6"
          resizeMode="contain"
        />

        <Text className="text-3xl font-bold mb-5">Sign In</Text>

        <View className="flex-row items-center mb-5">
          <CountryPicker
            countryCode={countryCode}
            withFilter
            withFlag
            withCallingCode
            withCountryNameButton
            onSelect={(c) => {
              setCountryCode(c.cca2);
              setCountry(c);
            }}
          />
          <TextInput
            className="border-b-2 border-green-600 flex-1 ml-3 text-lg"
            placeholder="77 #### ###"
            keyboardType="phone-pad"
            value={phoneNo}
            onChangeText={setPhoneNo}
          />
        </View>

        <Pressable
          onPress={handleSignIn}
          disabled={loading}
          className="bg-green-600 w-full py-4 rounded-full items-center"
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">Sign In</Text>
          )}
        </Pressable>

        <View className="flex-row justify-center items-center mt-6">
          <Text className="text-slate-500 dark:text-slate-400">
            Already have an account? 
          </Text>
          <Pressable
            onPress={() => {
              navigation.navigate("SignUpScreen");
            }}
            className="ml-1"
          >
            <Text className="text-green-600 font-bold">
              Sign Up
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}