import { useScroll } from "@/context/ScrollContext";
import { Entypo, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated from "react-native-reanimated";

const FAVORIS_MEDS = [
  {
    id: "1",
    name: "Doliprane 1000mg",
    type: "Paracétamol • 8 gélules",
    status: "En stock",
    icon: "pill",
    color: "#4A90E2",
  },
  {
    id: "2",
    name: "Amoxicilline 500mg",
    type: "Antibiotique • 12 comprimés",
    status: "Stock limité",
    icon: "medical-bag",
    color: "#FFB300",
  },
  {
    id: "3",
    name: "Spasfon Lyoc",
    type: "Antispasmodique • 10 lyocs",
    status: "En stock",
    icon: "cached",
    color: "#FF5252",
  },
  {
    id: "4",
    name: "Gaviscon Pro",
    type: "Anti-acide • Suspension buvable",
    status: "Rupture de stock",
    icon: "flask-outline",
    color: "#9C27B0",
  },
];

export default function FavorisScreen() {
  const [activeTab, setActiveTab] = useState("meds");
  const { onScroll, showTabBar } = useScroll();

  React.useEffect(() => {
    showTabBar();
  }, []);

  return (
    <View className="flex-1 bg-[#0F1729]">
      <StatusBar style="light" />

      <View className="flex-1 px-6 pt-16">
        {/* Header */}
        <View className="flex-row items-center justify-between mb-8">
          <Text className="text-white text-3xl font-bold">Mes Favoris</Text>
          <TouchableOpacity className="w-12 h-12 bg-background-secondary rounded-full items-center justify-center">
            <Entypo name="dots-three-vertical" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Tab Switcher */}
        <View className="flex-row bg-background-secondary p-1.5 rounded-2xl mb-8 border border-white/5">
          <TouchableOpacity
            onPress={() => setActiveTab("meds")}
            className={`flex-1 py-4 rounded-xl flex-row items-center justify-center ${activeTab === "meds" ? "bg-[#4A90E2]" : ""}`}
          >
            <Text
              className={`font-bold ${activeTab === "meds" ? "text-white" : "text-text-secondary"}`}
            >
              Médicaments
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab("pharma")}
            className={`flex-1 py-4 rounded-xl flex-row items-center justify-center ${activeTab === "pharma" ? "bg-[#4A90E2]" : ""}`}
          >
            <Text
              className={`font-bold ${activeTab === "pharma" ? "text-white" : "text-text-secondary"}`}
            >
              Pharmacies
            </Text>
          </TouchableOpacity>
        </View>

        <Animated.ScrollView
          onScroll={onScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {FAVORIS_MEDS.map((med) => (
            <TouchableOpacity
              key={med.id}
              className="bg-background-secondary rounded-3xl p-5 mb-4 border border-white/5 flex-row items-center"
            >
              <View className="w-16 h-16 rounded-2xl bg-background-tertiary items-center justify-center mr-4">
                <MaterialCommunityIcons
                  name={med.icon as any}
                  size={28}
                  color={med.color}
                />
              </View>

              <View className="flex-1">
                <View className="flex-row items-center justify-between mb-1">
                  <Text className="text-white font-bold text-base">
                    {med.name}
                  </Text>
                  <Ionicons name="heart" size={22} color="#4A90E2" />
                </View>
                <Text className="text-text-tertiary text-xs mb-3">
                  {med.type}
                </Text>

                <View className="flex-row items-center justify-between">
                  <View
                    className={`px-3 py-1.5 rounded-lg ${med.status === "En stock" ? "bg-green-500/10" : med.status === "Stock limité" ? "bg-orange-500/10" : "bg-red-500/10"}`}
                  >
                    <Text
                      className={`text-[10px] font-bold ${med.status === "En stock" ? "text-green-500" : med.status === "Stock limité" ? "text-orange-500" : "text-red-500"}`}
                    >
                      {med.status.toUpperCase()}
                    </Text>
                  </View>

                  <TouchableOpacity className="flex-row items-center">
                    <Text className="text-primary text-xs font-bold mr-1">
                      Trouver
                    </Text>
                    <Ionicons name="arrow-forward" size={14} color="#4A90E2" />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          <View className="items-center mt-12 mb-8">
            <View className="w-16 h-16 bg-background-secondary rounded-full items-center justify-center mb-4">
              <Ionicons name="information" size={32} color="#8A96A8" />
            </View>
            <Text className="text-text-tertiary text-center px-12 leading-5">
              Vos médicaments enregistrés apparaîtront ici.
            </Text>
          </View>
        </Animated.ScrollView>
      </View>
    </View>
  );
}
