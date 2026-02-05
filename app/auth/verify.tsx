import { AntDesign, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function VerifyScreen() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", ""]);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto focus next input
    if (text !== "" && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && code[index] === "" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background-primary"
    >
      <StatusBar style="light" />
      <View className="flex-1 px-6 pt-16 pb-12">
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 bg-background-secondary rounded-full items-center justify-center mb-10"
        >
          <AntDesign name="arrow-left" size={20} color="white" />
        </TouchableOpacity>

        {/* Header Icon */}
        <View className="items-center mb-10">
          <View className="w-24 h-24 bg-primary/20 rounded-3xl items-center justify-center mb-6">
            <MaterialCommunityIcons
              name="lock-outline"
              size={40}
              color="white"
            />
          </View>
          <Text className="text-white text-3xl font-bold mb-4">
            Vérification
          </Text>
          <Text className="text-text-secondary text-center text-lg leading-6 mb-1">
            Saisissez le code à 4 chiffres envoyé au
          </Text>
          <Text className="text-white text-xl font-bold">06 12 34 56 78</Text>
        </View>

        {/* PIN Inputs */}
        <View className="flex-row justify-center gap-4 mb-10">
          {code.map((digit, index) => (
            <View
              key={index}
              className={`w-16 h-20 bg-background-secondary border-2 ${digit ? "border-primary" : "border-text-muted/20"} rounded-2xl items-center justify-center`}
            >
              <TextInput
                ref={(el) => (inputs.current[index] = el)}
                value={digit}
                onChangeText={(text) => handleCodeChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType="number-pad"
                maxLength={1}
                className="text-white text-3xl font-bold p-0 text-center"
                style={{ width: "100%", textAlign: "center" }}
              />
            </View>
          ))}
        </View>

        {/* Resend Timer */}
        <View className="items-center mb-10">
          <View className="bg-background-secondary/50 rounded-full flex-row items-center px-6 py-4">
            <MaterialCommunityIcons
              name="clock-outline"
              size={20}
              color="#6B7785"
            />
            <Text className="text-text-secondary ml-2 font-medium">
              Renvoyer le code dans{" "}
              <Text className="text-primary font-bold">00:24</Text>
            </Text>
          </View>

          <TouchableOpacity className="mt-8">
            <Text className="text-text-secondary font-medium underline">
              {`Je n'ai pas reçu le code`}
            </Text>
          </TouchableOpacity>
        </View>

        <View className="flex-1" />

        {/* Confirm Button */}
        <TouchableOpacity
          className="bg-primary h-14 rounded-2xl flex-row items-center justify-center"
          onPress={() => router.replace("/(tabs)")}
        >
          <Text className="text-white text-lg font-bold mr-2">Valider</Text>
          <AntDesign name="arrow-right" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
