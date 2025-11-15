import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Good Evening</Text>
        <Ionicons name="notifications-outline" size={24} color="white" />
      </View>

      {/* Scrollable Content */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Recently Played */}
        <Text style={styles.sectionTitle}>Recently Played</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity style={styles.card}>
            <Image
              source={{ uri: "https://i.scdn.co/image/ab67616d0000b273b91a9ccab696648efa4c9bba" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardText}>Liked Songs</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card}>
            <Image
              source={{ uri: "https://i.scdn.co/image/ab67616d0000b273a0cb9c1c9eaba4bc1d651f2b" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardText}>Daily Mix 1</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Your Playlists */}
        <Text style={styles.sectionTitle}>Your Playlists</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity style={styles.playlistCard}>
            <Image
              source={{ uri: "https://i.scdn.co/image/ab67616d0000b2738ecafcfb44f489926b8c756a" }}
              style={styles.playlistImage}
            />
            <Text style={styles.playlistText}>Chill Vibes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.playlistCard}>
            <Image
              source={{ uri: "https://i.scdn.co/image/ab67616d0000b273df9b6c6466c740249e89bc33" }}
              style={styles.playlistImage}
            />
            <Text style={styles.playlistText}>Workout</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.playlistCard}>
            <Image
              source={{ uri: "https://i.scdn.co/image/ab67616d0000b273c1a6f7a93b85eac8c43c37d0" }}
              style={styles.playlistImage}
            />
            <Text style={styles.playlistText}>Hip Hop</Text>
          </TouchableOpacity>
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Main container
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingHorizontal: 15,
    paddingTop: 50,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  // Section Titles
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 15,
  },

  // Cards (Recently Played)
  card: {
    marginRight: 15,
    alignItems: "center",
  },
  cardImage: {
    width: 120,
    height: 120,
    borderRadius: 10,
  },
  cardText: {
    color: "white",
    marginTop: 8,
    fontSize: 14,
  },

  // Playlist Cards
  playlistCard: {
    marginRight: 15,
    alignItems: "center",
  },
  playlistImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  playlistText: {
    color: "white",
    marginTop: 6,
    fontSize: 13,
  },
});

