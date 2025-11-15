import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { setAccentColor, setTheme } from "../../store/themeSlice";

export default function SettingsScreen() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme);

  // Local switches
  const [downloadOnlyWifi, setDownloadOnlyWifi] = useState(true);
  const [autoplay, setAutoplay] = useState(false);
  const [explicitContent, setExplicitContent] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(theme.mode === "dark");

  // 🧩 Load saved theme on mount
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("theme");
        const savedAccent = await AsyncStorage.getItem("accent");
        if (savedTheme) {
          dispatch(setTheme(savedTheme as "light" | "dark" | "custom"));
          setIsDarkMode(savedTheme === "dark");
        }
        if (savedAccent) dispatch(setAccentColor(savedAccent));
      } catch (e) {
        console.error("Failed to load theme:", e);
      }
    };
    loadTheme();
  }, [dispatch]);

  // 🧩 Save theme persistently when changed
  useEffect(() => {
    AsyncStorage.setItem("theme", theme.mode);
    AsyncStorage.setItem("accent", theme.accentColor);
  }, [theme]);

  // ✅ Toggle dark/light mode
  const handleThemeToggle = (value: boolean) => {
    const newTheme = value ? "dark" : "light";
    setIsDarkMode(value);
    dispatch(setTheme(newTheme));
  };

  const isDark = theme.mode === "dark";
  const backgroundColor = isDark ? "#000" : "#fff";
  const textColor = isDark ? "#fff" : "#000";
  const grayColor = isDark ? "#888" : "#555";
  const dividerColor = isDark ? "#222" : "#ddd";

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate("MainTabs", { screen: "Home" })}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="chevron-back" size={28} color={textColor} />
        </TouchableOpacity>
        <Text style={[styles.header, { color: textColor }]}>
          Settings and Privacy
        </Text>
      </View>

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: grayColor }]}>Account</Text>

        <TouchableOpacity
          style={[styles.item, { borderBottomColor: dividerColor }]}
          onPress={() => navigation.navigate("Profile")}
        >
          <Text style={[styles.itemText, { color: textColor }]}>
            View Profile
          </Text>
          <Ionicons name="chevron-forward" size={18} color={grayColor} />
        </TouchableOpacity>

        <View style={[styles.item, { borderBottomColor: dividerColor }]}>
          <Text style={[styles.itemText, { color: textColor }]}>
            Email: user@email.com
          </Text>
        </View>
      </View>

      {/* Playback Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: grayColor }]}>Playback</Text>

        <View style={[styles.item, { borderBottomColor: dividerColor }]}>
          <Text style={[styles.itemText, { color: textColor }]}>Autoplay</Text>
          <Switch
            value={autoplay}
            onValueChange={setAutoplay}
            trackColor={{ false: "#333", true: theme.accentColor }}
            thumbColor={autoplay ? theme.accentColor : grayColor}
          />
        </View>

        <View style={[styles.item, { borderBottomColor: dividerColor }]}>
          <Text style={[styles.itemText, { color: textColor }]}>
            Allow Explicit Content
          </Text>
          <Switch
            value={explicitContent}
            onValueChange={setExplicitContent}
            trackColor={{ false: "#333", true: theme.accentColor }}
            thumbColor={explicitContent ? theme.accentColor : grayColor}
          />
        </View>
      </View>

      {/* Downloads Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: grayColor }]}>Downloads</Text>

        <View style={[styles.item, { borderBottomColor: dividerColor }]}>
          <Text style={[styles.itemText, { color: textColor }]}>
            Download using Wi-Fi only
          </Text>
          <Switch
            value={downloadOnlyWifi}
            onValueChange={setDownloadOnlyWifi}
            trackColor={{ false: "#333", true: theme.accentColor }}
            thumbColor={downloadOnlyWifi ? theme.accentColor : grayColor}
          />
        </View>
      </View>

      {/* 🎨 Appearance Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: grayColor }]}>Appearance</Text>

        <View style={[styles.item, { borderBottomColor: dividerColor }]}>
          <Text style={[styles.itemText, { color: textColor }]}>Dark Mode</Text>
          <Switch
            value={isDarkMode}
            onValueChange={handleThemeToggle}
            trackColor={{ false: "#333", true: theme.accentColor }}
            thumbColor={isDarkMode ? theme.accentColor : grayColor}
          />
        </View>

        <TouchableOpacity
          style={[styles.item, { borderBottomColor: dividerColor }]}
          onPress={() => {
            dispatch(setTheme("custom"));
            dispatch(setAccentColor("#FF4081")); // 💖 pink example
          }}
        >
          <Text style={[styles.itemText, { color: textColor }]}>
            Use Custom Theme
          </Text>
          <Ionicons name="color-palette-outline" size={18} color={grayColor} />
        </TouchableOpacity>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: grayColor }]}>About</Text>

        <View style={[styles.item, { borderBottomColor: dividerColor }]}>
          <Text style={[styles.itemText, { color: textColor }]}>Version 1.0.0</Text>
        </View>

        <TouchableOpacity
          style={[styles.item, { borderBottomColor: dividerColor }]}
        >
          <Text style={[styles.itemText, { color: textColor }]}>
            Terms and Privacy Policy
          </Text>
          <Ionicons name="chevron-forward" size={18} color={grayColor} />
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity style={[styles.logoutButton, { borderTopColor: dividerColor }]}>
        <Ionicons name="log-out-outline" size={20} color={theme.accentColor} />
        <Text style={[styles.logoutText, { color: theme.accentColor }]}>
          Log out
        </Text>
      </TouchableOpacity>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  backButton: {
    padding: 8,
    marginRight: 10,
    borderRadius: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
  },
  section: {
    marginBottom: 35,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "bold",
    textTransform: "uppercase",
    marginBottom: 12,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 0.3,
  },
  itemText: {
    fontSize: 16,
  },
  logoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderTopWidth: 0.3,
    paddingVertical: 25,
  },
  logoutText: {
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
});
