import { useScroll } from "@/context/ScrollContext";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import Animated from "react-native-reanimated";

const ACCOUNT_ITEMS = [
  {
    id: "1",
    title: "Informations personnelles",
    subtitle: "Profil, email, téléphone",
    icon: "person-outline",
    color: "#448AFF",
  },
  {
    id: "2",
    title: "Historique des commandes",
    subtitle: "Suivre vos achats passés",
    icon: "bag-outline",
    color: "#4CAF50",
  },
  {
    id: "3",
    title: "Gestion des prescriptions",
    subtitle: "Gérez vos ordonnances actives",
    icon: "document-text-outline",
    color: "#9C27B0",
  },
];

const PREFERENCE_ITEMS = [
  {
    id: "4",
    title: "Paramètres",
    subtitle: "Notifications, langue, affichage",
    icon: "settings-outline",
    color: "#607D8B",
  },
  {
    id: "5",
    title: "Aide & Support",
    subtitle: "Centre d'assistance et FAQ",
    icon: "help-circle-outline",
    color: "#795548",
  },
];

export default function CompteScreen() {
  const { onScroll, showTabBar } = useScroll();

  React.useEffect(() => {
    showTabBar();
  }, []);

  return (
    <View className="flex-1 bg-[#0F1729]">
      <StatusBar style="light" />

      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View className="items-center pt-20 pb-10">
          <View className="relative">
            <Image
              source={{ uri: "https://i.pravatar.cc/150?u=thomas" }}
              className="w-28 h-28 rounded-full border-4 border-background-secondary"
            />
            <TouchableOpacity className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full border-4 border-[#0F1729] items-center justify-center">
              <Feather name="edit-2" size={12} color="white" />
            </TouchableOpacity>
          </View>
          <Text className="text-white text-3xl font-bold mt-4">
            Thomas Martin
          </Text>
          <Text className="text-text-tertiary text-base">
            thomas.martin@email.com
          </Text>
        </View>

        {/* Sections */}
        <View className="px-6">
          <Text className="text-text-tertiary text-xs font-bold uppercase tracking-widest mb-4">
            Compte
          </Text>
          <View className="bg-background-secondary rounded-3xl overflow-hidden border border-white/5 mb-8">
            {ACCOUNT_ITEMS.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                className={`flex-row items-center p-5 ${index !== ACCOUNT_ITEMS.length - 1 ? "border-b border-white/5" : ""}`}
              >
                <View className="w-12 h-12 rounded-2xl bg-background-tertiary items-center justify-center mr-4">
                  <Ionicons
                    name={item.icon as any}
                    size={22}
                    color={item.color}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-bold text-base">
                    {item.title}
                  </Text>
                  <Text className="text-text-tertiary text-xs">
                    {item.subtitle}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#8A96A8" />
              </TouchableOpacity>
            ))}
          </View>

          <Text className="text-text-tertiary text-xs font-bold uppercase tracking-widest mb-4">
            Préférences
          </Text>
          <View className="bg-background-secondary rounded-3xl overflow-hidden border border-white/5 mb-10">
            {PREFERENCE_ITEMS.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                className={`flex-row items-center p-5 ${index !== PREFERENCE_ITEMS.length - 1 ? "border-b border-white/5" : ""}`}
              >
                <View className="w-12 h-12 rounded-2xl bg-background-tertiary items-center justify-center mr-4">
                  <Ionicons
                    name={item.icon as any}
                    size={22}
                    color={item.color}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-bold text-base">
                    {item.title}
                  </Text>
                  <Text className="text-text-tertiary text-xs">
                    {item.subtitle}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#8A96A8" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout Button */}
          <TouchableOpacity className="bg-red-500/10 border border-red-500/20 py-5 rounded-3xl flex-row items-center justify-center">
            <MaterialCommunityIcons name="logout" size={20} color="#FF5252" />
            <Text className="text-red-500 font-bold text-lg ml-2">
              Déconnexion
            </Text>
          </TouchableOpacity>

          <Text className="text-text-tertiary text-center text-xs mt-8">
            Version 2.4.0 (Build 129)
          </Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
}
