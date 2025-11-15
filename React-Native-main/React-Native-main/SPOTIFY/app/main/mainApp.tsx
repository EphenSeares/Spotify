import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Provider, useDispatch, useSelector } from "react-redux";
import { RootState, store } from "../store/store";
import { setAccentColor, setTheme } from "../store/themeSlice";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";

function MainAppContent() {
  const router = useRouter();
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme);

  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await AsyncStorage.getItem("theme");
      const savedAccent = await AsyncStorage.getItem("accent");
      if (savedTheme) dispatch(setTheme(savedTheme as any));
      if (savedAccent) dispatch(setAccentColor(savedAccent));
    };
    loadTheme();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("theme", theme.mode);
    AsyncStorage.setItem("accent", theme.accentColor);
  }, [theme]);

  const isDark = theme.mode === "dark";

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      marginTop: 80,
      alignItems: "center",
      marginBottom: 40,
    },
    welcome: {
      color: isDark ? "white" : "black",
      fontSize: 32,
      fontWeight: "900",
      letterSpacing: 1,
    },
    subtitle: {
      color: isDark ? "#7a7a7a" : "#555",
      fontSize: 14,
      marginTop: 5,
    },
    card: {
      width: "88%",
      borderRadius: 22,
      padding: 20,
      alignSelf: "center",
      marginBottom: 20,
      backgroundColor: isDark ? "#0f0f0f" : "#f4f4f4",
      shadowColor: theme.accentColor,
      shadowOpacity: 0.25,
      shadowOffset: { width: 0, height: 4 },
      shadowRadius: 12,
    },
    cardButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 15,
      borderRadius: 16,
      marginBottom: 12,
      backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
    },
    cardText: {
      fontSize: 18,
      fontWeight: "700",
      color: isDark ? "white" : "black",
    },
    iconWrap: {
      backgroundColor: theme.accentColor,
      padding: 10,
      borderRadius: 12,
    },
    accentPreview: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: theme.accentColor,
      alignSelf: "center",
      marginTop: 10,
    },
  });

  return (
    <LinearGradient
      colors={isDark ? ["#000", "#0c0c0c", "#050505"] : ["#ffffff", "#e8e8e8"]}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome Back 🎧</Text>
        <Text style={styles.subtitle}>Choose a feature to explore</Text>
      </View>

      <View style={styles.card}>
        <TouchableOpacity
          style={styles.cardButton}
          onPress={() => router.push("/spotify/MainContainer")}
        >
          <Text style={styles.cardText}>Spotify</Text>
          <View style={styles.iconWrap}>
            <AntDesign name="play" size={20} color="white" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cardButton}
          onPress={() => router.push("../spotify/screens/MapScreen")}
        >
          <Text style={styles.cardText}>Map</Text>
          <View style={styles.iconWrap}>
            <AntDesign name="enviromento" size={20} color="white" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cardButton}
          onPress={() => router.push("../spotify/screens/CameraScreen")}
        >
          <Text style={styles.cardText}>Camera</Text>
          <View style={styles.iconWrap}>
            <AntDesign name="camerao" size={20} color="white" />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.accentPreview} />
    </LinearGradient>
  );
}

export default function MainApp() {
  return (
    <Provider store={store}>
      <MainAppContent />
    </Provider>
  );
}
