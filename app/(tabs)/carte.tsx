import { useScroll } from "@/context/ScrollContext";
import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function CarteScreen() {
  const { showTabBar } = useScroll();

  React.useEffect(() => {
    showTabBar();
  }, []);

  return (
    <View className="flex-1 bg-[#0F1729]">
      <StatusBar style="light" />

      {/* Map Mockup Background */}
      <View className="flex-1 bg-[#1a2333] items-center justify-center">
        {/* Dummy Map Markers */}
        <View className="absolute top-1/3 left-1/4">
          <View className="bg-background-secondary p-3 rounded-full border-2 border-primary">
            <MaterialCommunityIcons
              name="medical-bag"
              size={24}
              color="#4A90E2"
            />
          </View>
          <View className="w-1 h-3 bg-primary self-center" />
        </View>

        <View className="absolute top-1/2 right-1/3">
          <View className="bg-background-secondary p-3 rounded-full border-2 border-white/20">
            <MaterialCommunityIcons
              name="medical-bag"
              size={20}
              color="#8A96A8"
            />
          </View>
        </View>

        <View className="absolute bottom-1/3 left-1/2">
          <View className="bg-background-secondary p-3 rounded-full border-2 border-white/20">
            <MaterialCommunityIcons
              name="medical-bag"
              size={20}
              color="#8A96A8"
            />
          </View>
        </View>
      </View>

      {/* Search Overlay */}
      <View className="absolute top-16 left-6 right-6">
        <View className="flex-row items-center bg-background-primary/95 rounded-2xl px-4 h-14 border border-white/10 shadow-lg">
          <Ionicons name="search" size={20} color="#8A96A8" />
          <TextInput
            placeholder="Rechercher une pharmacie..."
            placeholderTextColor="#8A96A8"
            className="flex-1 ml-3 text-white"
          />
          <View className="w-[1px] h-6 bg-white/10 mx-2" />
          <TouchableOpacity>
            <Ionicons name="options-outline" size={22} color="#4A90E2" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Sheet Mockup */}
      <View className="absolute bottom-24 left-4 right-4 bg-background-secondary rounded-[40px] p-6 border border-white/10 shadow-2xl">
        <View className="w-12 h-1.5 bg-white/10 rounded-full self-center mb-6" />

        <View className="flex-row justify-between items-start mb-4">
          <View className="flex-1">
            <Text className="text-white text-2xl font-bold mb-1">
              Pharmacie Centrale
            </Text>
            <Text className="text-text-tertiary text-sm">
              24 Rue de la République, 75001 Paris
            </Text>
          </View>
          <View className="bg-green-500/10 px-3 py-1.5 rounded-xl">
            <Text className="text-green-500 font-bold text-[10px]">OUVERT</Text>
          </View>
        </View>

        <View className="flex-row gap-3 mb-8">
          <View className="flex-1 flex-row items-center bg-background-tertiary/50 py-3 px-4 rounded-2xl border border-white/5">
            <Ionicons name="navigate" size={16} color="#4A90E2" />
            <Text className="text-white font-medium ml-2">0.5 km</Text>
          </View>
          <View className="flex-[1.2] flex-row items-center bg-background-tertiary/50 py-3 px-4 rounded-2xl border border-white/5">
            <Ionicons name="time" size={16} color="#4A90E2" />
            <Text className="text-white font-medium ml-2">Ferme à 20h00</Text>
          </View>
        </View>

        <View className="flex-row gap-4">
          <TouchableOpacity className="flex-1 bg-primary h-16 rounded-3xl flex-row items-center justify-center">
            <FontAwesome5 name="directions" size={18} color="white" />
            <Text className="text-white font-bold text-lg ml-2">
              Itinéraire
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-background-tertiary h-16 rounded-3xl flex-row items-center justify-center border border-white/5">
            <Ionicons name="call" size={20} color="white" />
            <Text className="text-white font-bold text-lg ml-2">Appeler</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
