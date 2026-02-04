import { AppColors } from "@/constants/colors";
import React from "react";
import { StyleSheet, View } from "react-native";

interface OnboardingPaginationProps {
  totalScreens: number;
  currentIndex: number;
}

export default function OnboardingPagination({
  totalScreens,
  currentIndex,
}: OnboardingPaginationProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalScreens }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === currentIndex ? styles.activeDot : styles.inactiveDot,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    width: 32,
    backgroundColor: AppColors.primary.DEFAULT,
  },
  inactiveDot: {
    width: 8,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
});
