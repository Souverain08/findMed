import {
  AntDesign,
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

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [method, setMethod] = useState<"email" | "phone">("email");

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
        <View className="flex-1 px-6 pt-16 pb-12">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-8">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-10 h-10 bg-background-secondary rounded-full items-center justify-center"
            >
              <AntDesign name="arrow-left" size={20} color="white" />
            </TouchableOpacity>
            <Text className="text-text-muted text-xs uppercase tracking-widest font-bold">
              SÉCURITÉ
            </Text>
            <View className="w-10" />
          </View>

          {/* Logo Area */}
          <View className="items-center mb-7">
            <View className="w-24 h-24 bg-primary/20 rounded-3xl items-center justify-center mb-6">
              <View className="w-16 h-16 rounded-2xl items-center justify-center relative">
                <MaterialCommunityIcons
                  name="lock-reset"
                  size={47}
                  color="white"
                />
                <View className="absolute -top-4 -right-6 w-6 h-6 bg-primary border-2 border-background-primary rounded-lg items-center justify-center">
                  <MaterialCommunityIcons
                    name="medical-bag"
                    size={12}
                    color="white"
                  />
                </View>
              </View>
            </View>
            <Text className="text-white text-3xl font-bold mb-2 text-center">
              Mot de passe oublié ?
            </Text>
            <Text className="text-text-secondary text-center text-base leading-6 px-4">
              Pas de panique. Entrez vos informations pour réinitialiser votre
              accès.
            </Text>
          </View>

          {/* Toggle Method */}
          <View className="flex-row bg-background-secondary p-1.5 rounded-2xl mb-7">
            <TouchableOpacity
              onPress={() => setMethod("email")}
              className={`flex-1 py-3 rounded-xl flex-row items-center justify-center ${method === "email" ? "bg-background-tertiary" : ""}`}
            >
              <MaterialCommunityIcons
                name="email-outline"
                size={20}
                color={method === "email" ? "white" : "#6B7785"}
              />
              <Text
                className={`ml-2 font-bold ${method === "email" ? "text-white" : "text-text-muted"}`}
              >
                Email
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setMethod("phone")}
              className={`flex-1 py-3 rounded-xl flex-row items-center justify-center ${method === "phone" ? "bg-background-tertiary" : ""}`}
            >
              <MaterialCommunityIcons
                name="cellphone"
                size={20}
                color={method === "phone" ? "white" : "#6B7785"}
              />
              <Text
                className={`ml-2 font-bold ${method === "phone" ? "text-white" : "text-text-muted"}`}
              >
                Téléphone
              </Text>
            </TouchableOpacity>
          </View>

          {/* Input */}
          <View className="mb-7">
            <Text className="text-white mb-2 ml-1">
              {method === "email" ? "Adresse email" : "Numéro de téléphone"}
            </Text>
            <View className="flex-row items-center bg-background-secondary border border-text-muted/20 rounded-2xl px-4 h-14">
              <View className="w-8">
                <Ionicons
                  name={
                    method === "email" ? "at-outline" : "phone-portrait-outline"
                  }
                  size={20}
                  color="#6B7785"
                />
              </View>
              <TextInput
                placeholder={
                  method === "email" ? "exemple@patient.com" : "06 12 34 56 78"
                }
                placeholderTextColor="#6B7785"
                keyboardType={
                  method === "email" ? "email-address" : "phone-pad"
                }
                autoCapitalize="none"
                className="flex-1 text-white text-base"
              />
            </View>
            <Text className="text-text-muted mt-3 text-sm">
              Nous vous enverrons un lien sécurisé.
            </Text>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            className="bg-primary h-14 rounded-2xl flex-row items-center justify-center"
            onPress={() => router.push("/auth/verify")}
          >
            <Text className="text-white text-lg font-bold mr-2">
              Envoyer les instructions
            </Text>
            <MaterialCommunityIcons name="send" size={20} color="white" />
          </TouchableOpacity>

          <View className="flex-1" />

          {/* Return to Login */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-row items-center justify-center mt-10"
          >
            <AntDesign name="arrow-left" size={16} color="#6B7785" />
            <Text className="text-text-secondary font-bold ml-2">
              Retour à la connexion
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
