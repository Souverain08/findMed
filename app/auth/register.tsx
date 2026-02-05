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

export default function RegisterScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background-primary"
    >
      <StatusBar style="light" />
      {/* Header */}
      <View className="flex-row items-center justify-between pt-16 pb-4 px-6">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 bg-background-secondary rounded-full items-center justify-center"
        >
          <AntDesign name="arrow-left" size={20} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Inscription</Text>
        <View className="w-10" />
      </View>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-6 pb-12">
          {/* Logo Area */}
          <View className="items-center mb-7">
            <View className="w-24 h-24 bg-primary/20 rounded-3xl items-center justify-center mb-4">
              <MaterialCommunityIcons
                name="badge-account-outline"
                size={47}
                color="#8A96A8"
              />
            </View>
            <Text className="text-text-secondary text-3xl font-bold mb-2">
              Créez votre compte
            </Text>
            <Text className="text-text-tertiary text-center px-4">
              Rejoignez notre réseau pour localiser rapidement vos médicaments
              en pharmacie.
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4">
            {/* Nom complet */}
            <View>
              <Text className="text-white mb-2 ml-1">Nom complet</Text>
              <View className="flex-row items-center bg-background-secondary border border-text-muted/20 rounded-2xl px-4 h-14">
                <View className="w-10 items-center border-r border-text-muted/30 mr-3 py-1">
                  <AntDesign name="user" size={20} color="#6B7785" />
                </View>
                <TextInput
                  placeholder="Ex: Jean Dupont"
                  placeholderTextColor="#6B7785"
                  className="flex-1 text-white text-base"
                />
              </View>
            </View>

            {/* Numéro de téléphone */}
            <View>
              <Text className="text-white mb-2 ml-1">Numéro de téléphone</Text>
              <View className="flex-row items-center bg-background-secondary border border-text-muted/20 rounded-2xl px-4 h-14">
                <View className="w-10 items-center border-r border-text-muted/30 mr-3 py-1">
                  <Ionicons
                    name="phone-portrait-outline"
                    size={20}
                    color="#6B7785"
                  />
                </View>
                <TextInput
                  placeholder="Ex: 06 12 34 56 78"
                  placeholderTextColor="#6B7785"
                  keyboardType="phone-pad"
                  className="flex-1 text-white text-base"
                />
              </View>
            </View>

            {/* Email */}
            <View>
              <Text className="text-white mb-2 ml-1">Email</Text>
              <View className="flex-row items-center bg-background-secondary border border-text-muted/20 rounded-2xl px-4 h-14">
                <View className="w-10 items-center border-r border-text-muted/30 mr-3 py-1">
                  <MaterialCommunityIcons
                    name="email-outline"
                    size={20}
                    color="#6B7785"
                  />
                </View>
                <TextInput
                  placeholder="Ex: jean.dupont@email.com"
                  placeholderTextColor="#6B7785"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="flex-1 text-white text-base"
                />
              </View>
            </View>

            {/* Mot de passe */}
            <View>
              <Text className="text-white mb-2 ml-1">Mot de passe</Text>
              <View className="flex-row items-center bg-background-secondary border border-text-muted/20 rounded-2xl px-4 h-14">
                <View className="w-10 items-center border-r border-text-muted/30 mr-3 py-1">
                  <AntDesign name="lock" size={20} color="#6B7785" />
                </View>
                <TextInput
                  placeholder="8 caractères min."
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
            </View>

            {/* Button */}
            <TouchableOpacity
              className="bg-primary h-14 rounded-2xl flex-row items-center justify-center mt-4"
              onPress={() => router.push("/auth/verify")}
            >
              <Text className="text-white text-lg font-bold mr-2">
                Créer mon compte
              </Text>
              <AntDesign name="arrow-right" size={20} color="white" />
            </TouchableOpacity>

            {/* Terms */}
            <Text className="text-text-muted text-center text-xs px-4 mt-2">
              {`En cliquant sur "Créer mon compte", vous acceptez nos `}
              <Text className="text-primary">Conditions Générales</Text> et
              notre{" "}
              <Text className="text-primary">Politique de Confidentialité</Text>
              .
            </Text>
          </View>

          {/* Footer */}
          <View className="flex-row justify-center mt-7">
            <Text className="text-text-secondary">
              Vous avez déjà un compte ?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/auth/login")}>
              <Text className="text-primary font-bold">Se connecter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
