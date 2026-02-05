import {
  AntDesign,
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background-primary"
    >
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-6 pt-16 pb-6">
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 bg-background-secondary rounded-full items-center justify-center mb-5"
          >
            <AntDesign name="arrow-left" size={20} color="white" />
          </TouchableOpacity>

          {/* Logo Area */}
          <View className="items-center mb-8">
            <View className="w-24 h-24 bg-primary/20 rounded-3xl items-center justify-center mb-6">
              <MaterialCommunityIcons
                name="medical-bag"
                size={32}
                color="#4A90E2"
              />
            </View>
            <Text className="text-white text-3xl font-bold mb-3 text-center">
              Bienvenue
            </Text>
            <Text className="text-text-secondary text-center text-base px-8 leading-6">
              Connectez-vous pour accéder à vos ordonnances et trouver votre
              pharmacie.
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4">
            {/* Email */}
            <View>
              <Text className="text-white mb-2 ml-1">Adresse email</Text>
              <View className="flex-row items-center bg-background-secondary border border-text-muted/20 rounded-2xl px-4 h-14">
                <TextInput
                  placeholder="exemple@email.com"
                  placeholderTextColor="#6B7785"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="flex-1 text-white text-base"
                />
                <MaterialCommunityIcons
                  name="email-outline"
                  size={20}
                  color="#6B7785"
                />
              </View>
            </View>

            {/* Mot de passe */}
            <View>
              <Text className="text-white mb-2 ml-1">Mot de passe</Text>
              <View className="flex-row items-center bg-background-secondary border border-text-muted/20 rounded-2xl px-4 h-14">
                <TextInput
                  placeholder="Votre mot de passe"
                  placeholderTextColor="#6B7785"
                  secureTextEntry={!showPassword}
                  className="flex-1 text-white text-base"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color="#6B7785"
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                onPress={() => router.push("/auth/forgot-password")}
                className="mt-3 self-end"
              >
                <Text className="text-primary font-medium">
                  Mot de passe oublié ?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              className="bg-primary h-14 rounded-2xl flex-row items-center justify-center mt-2"
              onPress={() => router.replace("/(tabs)")}
            >
              <Text className="text-white text-lg font-bold">Se connecter</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center my-4">
              <View className="flex-1 h-[1px] bg-text-muted/20" />
              <Text className="text-text-muted px-4">Ou continuer avec</Text>
              <View className="flex-1 h-[1px] bg-text-muted/20" />
            </View>

            {/* Social Buttons */}
            <View className="flex-row gap-4">
              <TouchableOpacity className="flex-1 h-14 bg-background-secondary border border-text-muted/20 rounded-2xl flex-row items-center justify-center">
                <AntDesign name="github" size={20} color="white" />
                <Text className="text-white font-bold ml-3">Apple</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 h-14 bg-background-secondary border border-text-muted/20 rounded-2xl flex-row items-center justify-center">
                <FontAwesome name="google" size={20} color="#EA4335" />
                <Text className="text-white font-bold ml-3">Google</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View className="flex-row justify-center mt-8 mb-6">
            <Text className="text-text-secondary">Pas encore de compte ? </Text>
            <TouchableOpacity onPress={() => router.push("/auth/register")}>
              <Text className="text-primary font-bold">{"S'inscrire"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
