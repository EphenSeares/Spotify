import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";
import { DrawerContentComponentProps } from "@react-navigation/drawer";

export default function CustomDrawer({ navigation }: DrawerContentComponentProps) {
  return (
    <View style={styles.container}>
      {/* Profile Section */}
      <TouchableOpacity
        style={styles.profileSection}
        onPress={() => navigation.navigate("Profile")} // ✅ Correct route name
      >
        <View style={styles.profileIcon}>
          <Text style={styles.profileLetter}>J</Text>
        </View>
        <View>
          <Text style={styles.name}>Justin Bryson Y. Mepiesa</Text>
          <Text style={styles.viewProfile}>View Profile</Text>
        </View>
      </TouchableOpacity>

      {/* Drawer Items */}
      <TouchableOpacity style={styles.item}>
        <Ionicons name="person-add" size={20} color="white" />
        <Text style={styles.text}>Add account</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <Feather name="zap" size={20} color="white" />
        <Text style={styles.text}>What's new</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="time-outline" size={20} color="white" />
        <Text style={styles.text}>Recents</Text>
      </TouchableOpacity>

      {/* Settings */}
      <TouchableOpacity
        style={styles.item}
        onPress={() => navigation.navigate("SettingsScreen")}
      >
        <MaterialIcons name="settings" size={20} color="white" />
        <Text style={styles.text}>Settings and privacy</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  profileIcon: {
    backgroundColor: "#1DB954",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  profileLetter: {
    color: "black",
    fontWeight: "bold",
    fontSize: 22,
  },
  name: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
  viewProfile: {
    color: "gray",
    fontSize: 13,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  text: {
    color: "white",
    fontSize: 15,
    marginLeft: 15,
  },
});
