import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function ScanScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [flash, setFlash] = useState<"off" | "on">("off");
  const [scanned, setScanned] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const cameraRef = useRef<any>(null);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  if (!permission) {
    // Camera permissions are still loading.
    return (
      <View className="flex-1 bg-[#0F1729] items-center justify-center">
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  if (!permission.granted) {
    // Camera permissions are not granted.
    return (
      <View className="flex-1 bg-[#0F1729] items-center justify-center px-10">
        <MaterialCommunityIcons name="camera-off" size={64} color="#8A96A8" />
        <Text className="text-white text-lg font-bold mt-6 text-center">
          Accès caméra refusé
        </Text>
        <Text className="text-text-tertiary text-center mt-2 mb-8">
          Nous avons besoin de votre autorisation pour utiliser la caméra afin
          de scanner vos ordonnances.
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-primary px-8 py-4 rounded-2xl"
        >
          <Text className="text-white font-bold text-lg">
            Autoriser la caméra
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarcodeScanned = ({
    type,
    data,
  }: {
    type: string;
    data: string;
  }) => {
    if (scanned) return;
    setScanned(true);
    setIsAnalyzing(true);

    // Haptic feedback would be nice here if expo-haptics was used more broadly
    Alert.alert("Ordonnance détectée", `Données : ${data}`, [
      {
        text: "Annuler",
        onPress: () => {
          setScanned(false);
          setIsAnalyzing(false);
        },
        style: "cancel",
      },
      {
        text: "Continuer",
        onPress: () => {
          // Navigate to details or results page
          console.log("Scanned:", data);
          setScanned(false);
          setIsAnalyzing(false);
        },
      },
    ]);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setIsAnalyzing(true);
      // Simulate analysis
      setTimeout(() => {
        setIsAnalyzing(false);
        Alert.alert(
          "Analyse de l'image",
          "Ordonnance importée avec succès de la galerie.",
        );
      }, 2000);
    }
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      setIsAnalyzing(true);
      try {
        const photo = await cameraRef.current.takePictureAsync();
        console.log(photo.uri);
        // Simulate analysis
        setTimeout(() => {
          setIsAnalyzing(false);
          Alert.alert(
            "Capture réussie",
            "L'ordonnance a été capturée et est en cours d'analyse.",
          );
        }, 1500);
      } catch (e) {
        setIsAnalyzing(false);
        Alert.alert("Erreur", "Impossible de prendre la photo.");
      }
    }
  };

  const toggleFlash = () => {
    setFlash((current) => (current === "off" ? "on" : "off"));
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar style="light" />

      {/* Camera View */}
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        enableTorch={flash === "on"}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        ref={cameraRef}
      />

      {/* Overlay UI */}
      <View className="flex-1 justify-between py-16">
        {/* Header */}
        <View className="flex-row items-center justify-between px-6">
          <TouchableOpacity
            onPress={() => router.push("/")}
            className="w-12 h-12 bg-black/40 rounded-full items-center justify-center border border-white/10"
          >
            <Ionicons name="close" size={28} color="white" />
          </TouchableOpacity>

          <Text className="text-white text-base font-bold tracking-widest uppercase shadow-sm">
            Scanner Ordonnance
          </Text>

          <TouchableOpacity
            onPress={toggleFlash}
            className={`w-12 h-12 rounded-full items-center justify-center border border-white/10 ${flash === "on" ? "bg-primary" : "bg-black/40"}`}
          >
            <Ionicons
              name={flash === "on" ? "flash" : "flash-off"}
              size={22}
              color="white"
            />
          </TouchableOpacity>
        </View>

        {/* Scanning frame */}
        <View className="items-center justify-center">
          <View className="w-72 h-96 relative">
            {/* Corners */}
            <View className="absolute -top-1 -left-1 w-10 h-10 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
            <View className="absolute -top-1 -right-1 w-10 h-10 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
            <View className="absolute -bottom-1 -left-1 w-10 h-10 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
            <View className="absolute -bottom-1 -right-1 w-10 h-10 border-b-4 border-r-4 border-primary rounded-br-2xl" />

            {/* Scanning line animation could go here */}
            {isAnalyzing && (
              <View className="absolute inset-0 items-center justify-center bg-black/20">
                <ActivityIndicator size="large" color="#4A90E2" />
              </View>
            )}
          </View>

          <Text className="text-white text-center font-medium px-16 mt-10 shadow-lg text-[15px]">
            {isAnalyzing
              ? "Analyse intelligente en cours..."
              : "Cadrez votre ordonnance pour l'analyser automatiquement"}
          </Text>
        </View>

        {/* Bottom controls */}
        <View className="flex-row items-center justify-around px-10">
          <TouchableOpacity onPress={pickImage} className="items-center">
            <View className="w-14 h-14 bg-black/40 rounded-full items-center justify-center mb-2 border border-white/10">
              <Ionicons name="images" size={24} color="white" />
            </View>
            <Text className="text-white font-medium text-xs">Galerie</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={takePicture}
            activeOpacity={0.7}
            className="w-20 h-20 bg-white rounded-full items-center justify-center border-[6px] border-white/30"
          >
            <View className="w-14 h-14 bg-white rounded-full border-2 border-primary" />
          </TouchableOpacity>

          <TouchableOpacity className="items-center">
            <View className="w-14 h-14 bg-black/40 rounded-full items-center justify-center mb-2 border border-white/10">
              <Ionicons name="help-circle" size={26} color="white" />
            </View>
            <Text className="text-white font-medium text-xs">Aide</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
