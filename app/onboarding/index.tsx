import OnboardingPagination from "@/components/OnboardingPagination";
import { AppColors } from "@/constants/colors";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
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
    // Navigate to main app (tabs)
    router.replace("/(tabs)");
  };

  const renderItem = ({ item }: { item: OnboardingScreen }) => (
    <View style={[styles.screenContainer, { width }]}>
      {/* Image Container */}
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
      </View>

      {/* Text Content */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.titleHighlight}>{item.titleHighlight}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoIcon}>
          <Text style={styles.logoEmoji}>💊</Text>
        </View>
        <Text style={styles.logoText}>PharmaFind</Text>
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
      <View style={styles.bottomSection}>
        {/* Pagination Dots */}
        <View style={styles.paginationContainer}>
          <OnboardingPagination
            totalScreens={onboardingData.length}
            currentIndex={currentIndex}
          />
        </View>

        {/* Commencer Button */}
        <TouchableOpacity
          onPress={handleNext}
          style={styles.button}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Commencer</Text>
          <Text style={styles.buttonArrow}>→</Text>
        </TouchableOpacity>

        {/* Skip Button */}
        <TouchableOpacity onPress={handleFinish} activeOpacity={0.7}>
          <Text style={styles.skipText}>PASSER L'INTRO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background.primary,
  },
  logoContainer: {
    position: "absolute",
    top: 64,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  logoIcon: {
    width: 40,
    height: 40,
    backgroundColor: AppColors.primary.DEFAULT,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  logoEmoji: {
    fontSize: 24,
    fontWeight: "bold",
  },
  logoText: {
    color: AppColors.text.primary,
    fontSize: 24,
    fontWeight: "bold",
  },
  screenContainer: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width: "100%",
    height: 390,
    // marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  textContainer: {
    alignItems: "center",
  },
  title: {
    color: AppColors.text.primary,
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  titleHighlight: {
    color: AppColors.primary.DEFAULT,
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 24,
  },
  description: {
    color: AppColors.text.secondary,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  paginationContainer: {
    marginBottom: 32,
  },
  button: {
    backgroundColor: AppColors.primary.DEFAULT,
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  buttonText: {
    color: AppColors.text.primary,
    fontSize: 18,
    fontWeight: "600",
  },
  buttonArrow: {
    color: AppColors.text.primary,
    fontSize: 18,
    marginLeft: 8,
  },
  skipText: {
    color: AppColors.text.tertiary,
    textAlign: "center",
    fontSize: 14,
  },
});
