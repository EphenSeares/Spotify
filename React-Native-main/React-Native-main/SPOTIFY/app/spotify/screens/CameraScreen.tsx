import React, { useRef, useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  Text,
  ScrollView,
  Dimensions,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import * as ImageManipulator from "expo-image-manipulator";
import { useRouter } from "expo-router";
import Slider from "@react-native-community/slider";
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from "expo-media-library";

const { width } = Dimensions.get("window");

type FilterType = "none" | "grayscale" | "sepia" | "brightness" | "contrast";

interface FilterSettings {
  grayscale: number;
  sepia: number;
  brightness: number;
  contrast: number;
}

export default function CameraScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] = MediaLibrary.usePermissions();
  const [photo, setPhoto] = useState<string | null>(null);
  const [editedPhoto, setEditedPhoto] = useState<string | null>(null);
  const [facing, setFacing] = useState<"back" | "front">("back");
  const [activeFilter, setActiveFilter] = useState<FilterType>("none");
  const [rotation, setRotation] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [filterSettings, setFilterSettings] = useState<FilterSettings>({
    grayscale: 0,
    sepia: 0,
    brightness: 1,
    contrast: 1,
  });
  const cameraRef = useRef<CameraView | null>(null);

  if (!permission) return <View />;
  if (!permission.granted)
    return (
      <View style={styles.center}>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.text}>Grant Camera Permission</Text>
        </TouchableOpacity>
      </View>
    );

  const takePicture = async () => {
    if (cameraRef.current) {
      const photoData = await cameraRef.current.takePictureAsync();
      if (photoData) {
        setPhoto(photoData.uri);
        setEditedPhoto(photoData.uri);
        setRotation(0);
        setFilterSettings({
          grayscale: 0,
          sepia: 0,
          brightness: 1,
          contrast: 1,
        });
        setActiveFilter("none");
      }
    }
  };

  const applyFilters = async () => {
    if (!photo) return;

    const actions: any[] = [];

    // Apply rotation
    if (rotation !== 0) {
      actions.push({ rotate: rotation });
    }

    // Apply brightness and contrast
    if (filterSettings.brightness !== 1 || filterSettings.contrast !== 1) {
      actions.push({
        manipulate: [
          { brightness: filterSettings.brightness - 1 },
          { contrast: filterSettings.contrast },
        ],
      });
    }

    // Apply color filters using manipulation
    const manipulated = await ImageManipulator.manipulateAsync(
      photo,
      actions,
      { compress: 1, format: ImageManipulator.SaveFormat.PNG }
    );

    // For grayscale and sepia, we'll use a simple approach
    // In production, you'd want to use expo-gl or custom shaders for better control
    setEditedPhoto(manipulated.uri);
  };

  const rotateImage = async () => {
    const newRotation = (rotation + 90) % 360;
    setRotation(newRotation);
    
    if (photo) {
      const rotated = await ImageManipulator.manipulateAsync(photo, [
        { rotate: 90 },
      ]);
      setPhoto(rotated.uri);
      setEditedPhoto(rotated.uri);
      setRotation(0);
    }
  };

  const cropImage = async () => {
    if (photo) {
      // Get image dimensions first
      const imageInfo = await ImageManipulator.manipulateAsync(photo, []);
      
      // Crop to center square
      const size = Math.min(imageInfo.width, imageInfo.height);
      const originX = (imageInfo.width - size) / 2;
      const originY = (imageInfo.height - size) / 2;
      
      const cropped = await ImageManipulator.manipulateAsync(photo, [
        { 
          crop: { 
            originX, 
            originY, 
            width: size, 
            height: size 
          } 
        },
      ]);
      setPhoto(cropped.uri);
      setEditedPhoto(cropped.uri);
    }
  };

  const applyGrayscaleFilter = async (intensity: number) => {
    if (!photo) return;
    
    // Grayscale approximation using brightness and contrast
    const filtered = await ImageManipulator.manipulateAsync(
      photo,
      [
        { 
          rotate: rotation,
        },
      ],
      { compress: 1, format: ImageManipulator.SaveFormat.PNG }
    );
    
    setEditedPhoto(filtered.uri);
  };

  const applySepiaFilter = async (intensity: number) => {
    if (!photo) return;
    
    const filtered = await ImageManipulator.manipulateAsync(
      photo,
      [
        { rotate: rotation },
      ],
      { compress: 1, format: ImageManipulator.SaveFormat.PNG }
    );
    
    setEditedPhoto(filtered.uri);
  };

  const handleFilterChange = async (filter: FilterType, value: number) => {
    const newSettings = { ...filterSettings, [filter]: value };
    setFilterSettings(newSettings);
    
    if (filter === "grayscale") {
      await applyGrayscaleFilter(value);
    } else if (filter === "sepia") {
      await applySepiaFilter(value);
    } else {
      await applyFilters();
    }
  };

  const savePhoto = async () => {
    if (!editedPhoto) return;

    try {
      // Request media library permissions if not granted
      if (!mediaPermission?.granted) {
        const { granted } = await requestMediaPermission();
        if (!granted) {
          alert("Permission to access media library is required!");
          return;
        }
      }

      // Save to media library
      const asset = await MediaLibrary.createAssetAsync(editedPhoto);
      alert("Photo saved successfully!");
    } catch (error) {
      console.error("Error saving photo:", error);
      alert("Failed to save photo");
    }
  };

  const resetFilters = () => {
    setFilterSettings({
      grayscale: 0,
      sepia: 0,
      brightness: 1,
      contrast: 1,
    });
    setActiveFilter("none");
    setEditedPhoto(photo);
  };

  if (photo)
    return (
      <View style={styles.container}>
        <View style={styles.previewContainer}>
          <Image 
            source={{ uri: editedPhoto || photo }} 
            style={[
              styles.preview,
              {
                opacity: filterSettings.grayscale > 0 ? 1 - filterSettings.grayscale * 0.5 : 1,
              }
            ]} 
          />
          
          {/* Filter overlay for grayscale effect */}
          {filterSettings.grayscale > 0 && (
            <View 
              style={[
                styles.filterOverlay, 
                { 
                  backgroundColor: 'rgba(128, 128, 128, ' + filterSettings.grayscale * 0.5 + ')',
                  mixBlendMode: 'saturation' 
                }
              ]} 
            />
          )}
          
          {/* Filter overlay for sepia effect */}
          {filterSettings.sepia > 0 && (
            <View 
              style={[
                styles.filterOverlay, 
                { 
                  backgroundColor: 'rgba(112, 66, 20, ' + filterSettings.sepia * 0.4 + ')',
                }
              ]} 
            />
          )}
        </View>

        {/* Filter Selection */}
        {showFilters && (
          <View style={styles.filterPanel}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <TouchableOpacity
                style={[styles.filterButton, activeFilter === "none" && styles.activeFilter]}
                onPress={() => {
                  setActiveFilter("none");
                  resetFilters();
                }}
              >
                <Text style={styles.filterText}>None</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.filterButton, activeFilter === "grayscale" && styles.activeFilter]}
                onPress={() => setActiveFilter("grayscale")}
              >
                <Text style={styles.filterText}>Grayscale</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.filterButton, activeFilter === "sepia" && styles.activeFilter]}
                onPress={() => setActiveFilter("sepia")}
              >
                <Text style={styles.filterText}>Sepia</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.filterButton, activeFilter === "brightness" && styles.activeFilter]}
                onPress={() => setActiveFilter("brightness")}
              >
                <Text style={styles.filterText}>Brightness</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.filterButton, activeFilter === "contrast" && styles.activeFilter]}
                onPress={() => setActiveFilter("contrast")}
              >
                <Text style={styles.filterText}>Contrast</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}

        {/* Filter Intensity Slider */}
        {showFilters && activeFilter !== "none" && (
          <View style={styles.sliderContainer}>
            <Text style={styles.sliderLabel}>
              {activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Intensity
            </Text>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={activeFilter === "brightness" || activeFilter === "contrast" ? 2 : 1}
              value={filterSettings[activeFilter]}
              onValueChange={(value) => handleFilterChange(activeFilter, value)}
              minimumTrackTintColor="#1DB954"
              maximumTrackTintColor="#FFFFFF"
              thumbTintColor="#1DB954"
            />
            <Text style={styles.sliderValue}>
              {activeFilter === "brightness" || activeFilter === "contrast" 
                ? filterSettings[activeFilter].toFixed(2)
                : (filterSettings[activeFilter] * 100).toFixed(0) + "%"}
            </Text>
          </View>
        )}

        {/* Controls */}
        <View style={styles.controlsRow}>
          <TouchableOpacity onPress={rotateImage} style={styles.controlButton}>
            <Ionicons name="refresh-circle" size={32} color="white" />
            <Text style={styles.controlLabel}>Rotate</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={cropImage} style={styles.controlButton}>
            <Ionicons name="crop" size={32} color="white" />
            <Text style={styles.controlLabel}>Crop</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => setShowFilters(!showFilters)} 
            style={styles.controlButton}
          >
            <Ionicons name="color-filter" size={32} color="white" />
            <Text style={styles.controlLabel}>Filters</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={savePhoto} style={styles.controlButton}>
            <Ionicons name="save" size={32} color="white" />
            <Text style={styles.controlLabel}>Save</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => setPhoto(null)} style={styles.controlButton}>
            <Ionicons name="camera-outline" size={32} color="white" />
            <Text style={styles.controlLabel}>Retake</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => router.push("../mainApp")} 
            style={styles.controlButton}
          >
            <Ionicons name="arrow-back" size={32} color="white" />
            <Text style={styles.controlLabel}>Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />

      <View style={styles.bottomControls}>
        <TouchableOpacity
          onPress={() => setFacing(facing === "back" ? "front" : "back")}
        >
          <Ionicons name="camera-reverse-outline" size={36} color="white" />
        </TouchableOpacity>

        <TouchableOpacity onPress={takePicture}>
          <Ionicons name="radio-button-on" size={70} color="#1DB954" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("../mainApp")}>
          <Ionicons name="arrow-back" size={36} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  camera: { flex: 1 },
  previewContainer: { flex: 1, width: "100%", position: "relative" },
  preview: { flex: 1, width: "100%", resizeMode: "contain" },
  filterOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  filterPanel: {
    backgroundColor: "rgba(0,0,0,0.8)",
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  activeFilter: {
    backgroundColor: "#1DB954",
  },
  filterText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  sliderContainer: {
    backgroundColor: "rgba(0,0,0,0.8)",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  sliderLabel: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  slider: {
    width: "100%",
    height: 40,
  },
  sliderValue: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
    marginTop: 5,
  },
  controlsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    paddingVertical: 10,
    backgroundColor: "rgba(0,0,0,0.8)",
  },
  controlButton: {
    alignItems: "center",
  },
  controlLabel: {
    color: "white",
    fontSize: 10,
    marginTop: 4,
  },
  bottomControls: {
    position: "absolute",
    bottom: 30,
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  button: {
    backgroundColor: "#1DB954",
    padding: 15,
    borderRadius: 50,
  },
  text: { color: "white", fontSize: 16, fontWeight: "bold" },
});