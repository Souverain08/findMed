import { ScrollProvider, useScroll } from "@/context/ScrollContext";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

function AnimatedTabBar({ state, descriptors, navigation }: any) {
  const { tabBarTranslateY } = useScroll();

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: withTiming(tabBarTranslateY.value, { duration: 300 }) },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        {
          flexDirection: "row",
          backgroundColor: "#0F1729",
          height: Platform.OS === "ios" ? 88 : 55,
          paddingBottom: Platform.OS === "ios" ? 28 : 0,
          paddingTop: 8,
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
          justifyContent: "space-around",
          alignItems: "center",
          borderTopColor: "rgba(255,255,255,0.05)",
          borderTopWidth: 1,
        },
        animatedStyle,
      ]}
    >
      {state.routes.map((route: any, index: number) => {
        if (route.name === "explore") return null;

        const { options } = descriptors[route.key];
        const label = options.title !== undefined ? options.title : route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Special case for Scan Button
        if (route.name === "scan") {
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.8}
              style={{
                top: -10,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  width: 65,
                  height: 65,
                  backgroundColor: "#4A90E2",
                  borderRadius: 35,
                  justifyContent: "center",
                  alignItems: "center",
                  borderWidth: 5,
                  borderColor: "#0F1729",
                }}
              >
                <MaterialCommunityIcons
                  name="qrcode-scan"
                  size={30}
                  color="white"
                />
              </View>
            </TouchableOpacity>
          );
        }

        const iconName = () => {
          switch (route.name) {
            case "index":
              return isFocused ? "home" : "home-outline";
            case "carte":
              return isFocused ? "map" : "map-outline";
            case "favoris":
              return isFocused ? "heart" : "heart-outline";
            case "compte":
              return isFocused ? "person" : "person-outline";
            default:
              return "square";
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            activeOpacity={0.7}
            style={{ alignItems: "center", flex: 1 }}
          >
            <Ionicons
              name={iconName() as any}
              size={24}
              color={isFocused ? "#4A90E2" : "#8A96A8"}
            />
            <Text
              style={{
                color: isFocused ? "#4A90E2" : "#8A96A8",
                fontSize: 10,
                fontWeight: "600",
                marginTop: 4,
              }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </Animated.View>
  );
}

export default function TabLayout() {
  return (
    <ScrollProvider>
      <Tabs
        tabBar={(props) => <AnimatedTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          // sceneContainerStyle: { backgroundColor: "#0F1729" },
        }}
      >
        <Tabs.Screen name="index" options={{ title: "Accueil" }} />
        <Tabs.Screen name="carte" options={{ title: "Carte" }} />
        <Tabs.Screen name="scan" options={{ title: "Scan" }} />
        <Tabs.Screen name="favoris" options={{ title: "Favoris" }} />
        <Tabs.Screen name="compte" options={{ title: "Compte" }} />
        <Tabs.Screen name="explore" options={{ href: null }} />
      </Tabs>
    </ScrollProvider>
  );
}
