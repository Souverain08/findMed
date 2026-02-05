import { useScroll } from "@/context/ScrollContext";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated from "react-native-reanimated";

const { width } = Dimensions.get("window");

const CATEGORIES = [
  {
    id: "1",
    name: "Fièvre & Douleur",
    count: 120,
    icon: "thermometer-outline",
    color: "#FF5252",
  },
  {
    id: "2",
    name: "Rhume & Grippe",
    count: 85,
    icon: "alert-circle-outline",
    color: "#448AFF",
  },
  {
    id: "3",
    name: "Digestion",
    count: 64,
    icon: "leaf-outline",
    color: "#4CAF50",
  },
  {
    id: "4",
    name: "Allergies",
    count: 42,
    icon: "flower-outline",
    color: "#FFB300",
  },
];

const PHARMACIES = [
  {
    id: "1",
    name: "Pharmacie Centrale",
    address: "24 Rue de la République",
    distance: "0.5 km",
    status: "Ouvert",
    closingTime: "20h",
    image:
      "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=400&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "Pharmacie du Port",
    address: "12 Quai des Chartrons",
    distance: "1.2 km",
    status: "Fermé",
    openingTime: "08h",
    image:
      "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&auto=format&fit=crop",
  },
];

export default function HomeScreen() {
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
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 pt-16 mb-8">
          <View className="flex-row items-center">
            <View className="relative">
              <Image
                source={{ uri: "https://i.pravatar.cc/150?u=thomas" }}
                className="w-12 h-12 rounded-full border-2 border-primary"
              />
              <View className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0F1729]" />
            </View>
            <View className="ml-3">
              <Text className="text-text-tertiary text-xs">Bonjour,</Text>
              <Text className="text-white font-bold text-base">
                Thomas Martin
              </Text>
            </View>
          </View>
          <TouchableOpacity className="w-10 h-10 bg-background-secondary rounded-full items-center justify-center">
            <Ionicons name="notifications-outline" size={22} color="white" />
            <View className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </TouchableOpacity>
        </View>

        {/* Hero Title */}
        <View className="px-6 mb-6">
          <Text className="text-white text-3xl font-bold">Trouvez votre</Text>
          <Text className="text-accent-green text-3xl font-bold">
            médicament
          </Text>
        </View>

        {/* Search Bar */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center bg-background-secondary rounded-2xl px-4 h-14 border border-white/5">
            <Ionicons name="search" size={20} color="#8A96A8" />
            <TextInput
              placeholder="Ex: Doliprane, Amoxicilline..."
              placeholderTextColor="#8A96A8"
              className="flex-1 ml-3 text-white"
            />
            <TouchableOpacity className="bg-background-tertiary p-2 rounded-lg">
              <MaterialCommunityIcons
                name="line-scan"
                size={20}
                color="white"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Suggestions */}
        <View className="mb-8">
          <Text className="text-text-tertiary text-xs font-bold uppercase tracking-widest px-6 mb-3">
            Suggestions rapides
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 24, paddingRight: 8 }}
          >
            {["Doliprane", "Spasfon", "Amoxicilline", "Gaviscon"].map(
              (item, index) => (
                <TouchableOpacity
                  key={index}
                  className={`flex-row items-center px-5 py-3 rounded-full mr-3 border ${index === 0 ? "bg-primary/20 border-primary" : "bg-background-secondary border-white/5"}`}
                >
                  {index === 0 && (
                    <Ionicons
                      name="time-outline"
                      size={16}
                      color="#4A90E2"
                      className="mr-2"
                    />
                  )}
                  <Text
                    className={`${index === 0 ? "text-primary" : "text-text-secondary"} font-medium`}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ),
            )}
          </ScrollView>
        </View>

        {/* Scan Banner */}
        <View className="px-6 mb-10">
          <LinearGradient
            colors={["#4A90E2", "#009688"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-3xl p-6 relative overflow-hidden"
          >
            <View className="flex-row items-center mb-4">
              <View className="w-10 h-10 bg-white/20 rounded-xl items-center justify-center mr-3">
                <MaterialCommunityIcons
                  name="line-scan"
                  size={24}
                  color="white"
                />
              </View>
              <Text className="text-white text-xl font-bold">
                Scanner une ordonnance
              </Text>
            </View>
            <Text className="text-white/80 text-sm leading-5 mb-6 pr-4">
              Prenez une photo de votre ordonnance pour identifier
              automatiquement tous les médicaments.
            </Text>
            <TouchableOpacity className="bg-white rounded-2xl py-4 items-center justify-center flex-row">
              <Ionicons name="camera" size={20} color="#4A90E2" />
              <Text className="text-primary font-bold ml-2">
                Prendre une photo
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Categories */}
        <View className="mb-10">
          <View className="flex-row items-center justify-between px-6 mb-4">
            <Text className="text-white text-xl font-bold">
              Parcourir par catégorie
            </Text>
            <TouchableOpacity>
              <Text className="text-primary">Voir tout</Text>
            </TouchableOpacity>
          </View>
          <View className="flex-row flex-wrap px-4">
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={{ width: (width - 48) / 2 }}
                className="p-2"
              >
                <View className="bg-background-secondary rounded-3xl p-5 border border-white/5 relative h-32 justify-between">
                  <View className="w-10 h-10 rounded-full bg-white/5 items-center justify-center">
                    <Ionicons
                      name={cat.icon as any}
                      size={22}
                      color={cat.color}
                    />
                  </View>
                  <View>
                    <Text className="text-white font-bold text-sm mb-1">
                      {cat.name}
                    </Text>
                    <Text className="text-text-tertiary text-[10px]">
                      {cat.count} produits
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={12}
                    color="#8A96A8"
                    className="absolute top-4 right-4"
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Nearby Pharmacies */}
        <View className="px-6">
          <Text className="text-white text-xl font-bold mb-4">
            Pharmacies à proximité
          </Text>
          {PHARMACIES.map((pharma) => (
            <TouchableOpacity
              key={pharma.id}
              className="bg-background-secondary rounded-3xl p-4 mb-4 flex-row items-center border border-white/5"
            >
              <Image
                source={{ uri: pharma.image }}
                className="w-20 h-20 rounded-2xl"
              />
              <View className="ml-4 flex-1">
                <View className="flex-row items-center justify-between mb-1">
                  <Text className="text-white font-bold text-base">
                    {pharma.name}
                  </Text>
                  <View
                    className={`px-2 py-1 rounded-lg ${pharma.status === "Ouvert" ? "bg-green-500/10" : "bg-red-500/10"}`}
                  >
                    <Text
                      className={`text-[10px] font-bold ${pharma.status === "Ouvert" ? "text-green-500" : "text-red-500"}`}
                    >
                      {pharma.status.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <Text className="text-text-tertiary text-xs mb-2">
                  {pharma.address}
                </Text>
                <View className="flex-row items-center">
                  <Ionicons name="location" size={12} color="#4A90E2" />
                  <Text className="text-primary text-[10px] font-bold ml-1">
                    {pharma.distance}
                  </Text>
                  <Ionicons
                    name="time"
                    size={12}
                    color="#8A96A8"
                    className="ml-3"
                  />
                  <Text className="text-text-tertiary text-[10px] ml-1">
                    {pharma.status === "Ouvert"
                      ? `Ferme à ${pharma.closingTime}`
                      : `Ouvre à ${pharma.openingTime}`}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.ScrollView>
    </View>
  );
}
