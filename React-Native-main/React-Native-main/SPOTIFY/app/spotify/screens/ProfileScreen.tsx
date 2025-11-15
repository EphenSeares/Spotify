import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NavigationProp, useNavigation } from "@react-navigation/native";

type ProfileStackParamList = {
  EditProfile: {
    profileData: {
      username: string;
      email: string;
      genre: string;
    };
    setProfileData: React.Dispatch<
      React.SetStateAction<{
        username: string;
        email: string;
        genre: string;
      }>
    >;
  };
};

export default function ProfileScreen() {
  const navigation = useNavigation<NavigationProp<ProfileStackParamList>>();

  // Fixed name and profile letter
  const name = "Justin Bryson Y. Mepiesa";
  const firstLetter = name.charAt(0).toUpperCase();

  const [profileData, setProfileData] = useState({
    username: "@justinbryson",
    email: "justinbryson@gmail.com",
    genre: "Pop",
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons name="chevron-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.header}>Profile</Text>
      </View>

      {/* Profile Info */}
      <View style={styles.profileSection}>
        <View style={styles.profileCircle}>
          <Text style={styles.profileLetter}>{firstLetter}</Text>
        </View>
        <Text style={styles.profileName}>{name}</Text>
        <Text style={styles.profileUsername}>
          {profileData.username || "@unknown"}
        </Text>
        <Text style={styles.profileEmail}>
          {profileData.email || "noemail@example.com"}
        </Text>
        <Text style={styles.profileGenre}>
          Favorite Genre: {profileData.genre || "None"}
        </Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>15</Text>
          <Text style={styles.statLabel}>Playlists</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>120</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>89</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>

      {/* Edit Profile Button */}
      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() =>
            navigation.navigate("EditProfile", {
              profileData,
              setProfileData,
            })
          }
        >
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Recently Played */}
      <Text style={styles.sectionTitle}>Recently Played</Text>
      <View style={styles.recentContainer}>
        <View style={styles.recentItem}>
          <Image
            source={{
              uri: "https://picsum.photos/200/200?random=1",
            }}
            style={styles.albumImage}
          />
          <Text style={styles.recentTitle}>Daily Mix 1</Text>
        </View>
        <View style={styles.recentItem}>
          <Image
            source={{
              uri: "https://picsum.photos/200/200?random=7",
            }}
            style={styles.albumImage}
          />
          <Text style={styles.recentTitle}>Chill Vibes</Text>
        </View>
      </View>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  backButton: {
    marginRight: 10,
    padding: 8,
    borderRadius: 20,
  },
  header: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 25,
  },
  profileCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#1DB954",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  profileLetter: {
    color: "white",
    fontSize: 40,
    fontWeight: "bold",
  },
  profileName: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  profileUsername: {
    color: "gray",
    fontSize: 14,
  },
  profileEmail: {
    color: "#B3B3B3",
    fontSize: 13,
    marginTop: 2,
  },
  profileGenre: {
    color: "#1DB954",
    fontSize: 15,
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  statLabel: {
    color: "gray",
    fontSize: 13,
  },
  buttonsRow: {
    alignItems: "center",
    marginBottom: 25,
  },
  editButton: {
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 25,
  },
  editButtonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "bold",
  },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  recentContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  recentItem: {
    width: "47%",
    backgroundColor: "#1A1A1A",
    borderRadius: 10,
    padding: 10,
  },
  albumImage: {
    width: "100%",
    height: 130,
    borderRadius: 8,
    marginBottom: 8,
  },
  recentTitle: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
});
