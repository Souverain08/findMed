import OnboardingPagination from "@/components/OnboardingPagination";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

interface OnboardingScreen {
  id: string;
  title: string;
  titleHighlight: string;
  description: string;
  image: any;
}

const onboardingData: OnboardingScreen[] = [
  {
    id: "1",
    title: "Votre santé,",
    titleHighlight: "sans attendre.",
    description:
      "Localisez instantanément les pharmacies qui ont votre ordonnance en stock.",
    image: require("@/assets/images/onboarding1.png"),
  },
  {
    id: "2",
    title: "Restez alerté,",
    titleHighlight: "soyez serein.",
    description:
      "Recevez des alertes de disponibilité et ne manquez plus jamais une prise grâce aux rappels intelligents.",
    image: require("@/assets/images/onboarding2.png"),
  },
  {
    id: "3",
    title: "Scannez votre",
    titleHighlight: "ordonnance.",
    description:
      "Prenez simplement une photo pour identifier vos médicaments et trouver les stocks disponibles.",
    image: require("@/assets/images/onboarding3.png"),
  },
];

export default function OnboardingIndex() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const router = useRouter();

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    // Navigate to auth login
    router.replace("/auth/login");
  };

  const renderItem = ({ item }: { item: OnboardingScreen }) => (
    <View className="items-center justify-center px-6" style={{ width }}>
      {/* Image Container */}
      <View className="w-full h-[390px] items-center justify-center">
        <Image
          source={item.image}
          className="w-full h-full"
          resizeMode="contain"
        />
      </View>

      {/* Text Content */}
      <View className="items-center">
        <Text className="text-text-primary text-4xl font-bold text-center">
          {item.title}
        </Text>
        <Text className="text-primary text-4xl font-bold text-center mb-3">
          {item.titleHighlight}
        </Text>
        <Text className="text-text-secondary text-base text-center leading-6 px-4">
          {item.description}
        </Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-background-primary">
      <StatusBar style="light" />

      {/* Logo */}
      <View className="absolute top-16 left-0 right-0 z-10 flex-row items-center justify-center">
        <View className="w-10 h-10 bg-primary rounded-xl items-center justify-center mr-3">
          <Text className="text-2xl font-bold">💊</Text>
        </View>
        <Text className="text-text-primary text-2xl font-bold">PharmaFind</Text>
      </View>

      {/* Onboarding Screens */}
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />

      {/* Bottom Section */}
      <View className="px-6 pb-12">
        {/* Pagination Dots */}
        <View className="mb-8">
          <OnboardingPagination
            totalScreens={onboardingData.length}
            currentIndex={currentIndex}
          />
        </View>

        {/* Commencer Button */}
        <TouchableOpacity
          onPress={handleNext}
          className="bg-primary rounded-2xl py-4 mb-4 flex-row items-center justify-center gap-2"
          activeOpacity={0.8}
        >
          <Text className="text-text-primary text-lg font-semibold">
            Commencer
          </Text>
          <AntDesign name="arrow-right" size={20} color="white" />
        </TouchableOpacity>

        {/* Skip Button */}
        <TouchableOpacity onPress={handleFinish} activeOpacity={0.7}>
          <Text className="text-text-tertiary text-center text-sm">
            PASSER L'INTRO
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
