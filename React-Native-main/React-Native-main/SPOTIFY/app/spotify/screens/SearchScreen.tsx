import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

export default function SearchScreen() {
  const theme = useSelector((state: RootState) => state.theme);
  const isDark = theme.mode === "dark";

  // 🎨 Dynamic Colors
  const backgroundColor = isDark ? "#000" : "#fff";
  const textColor = isDark ? "#fff" : "#000";
  const inputBg = isDark ? "#222" : "#f2f2f2";
  const inputText = isDark ? "#fff" : "#000";
  const placeholderColor = isDark ? "#888" : "#555";

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <View style={styles.header}>
        <View
          style={[
            styles.profileCircle,
            { backgroundColor: theme.accentColor },
          ]}
        >
          <Text style={styles.profileText}>J</Text>
        </View>
        <Text style={[styles.headerTitle, { color: textColor }]}>Search</Text>
        <Ionicons name="camera-outline" size={24} color={textColor} />
      </View>

      {/* Search Bar */}
      <View style={[styles.searchBar, { backgroundColor: inputBg }]}>
        <Ionicons
          name="search-outline"
          size={20}
          color={isDark ? "#ccc" : "#333"}
        />
        <TextInput
          placeholder="What do you want to listen to?"
          placeholderTextColor={placeholderColor}
          style={[styles.searchInput, { color: inputText }]}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Start Browsing */}
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Start browsing
        </Text>
        <View style={styles.grid}>
          <TouchableOpacity style={[styles.card, { backgroundColor: "#b350b3" }]}>
            <Text style={styles.cardText}>Music</Text>
            <Image
              source={require("../../../assets/musicImages/Music.png")}
              style={styles.cardImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.card, { backgroundColor: "#1c7a63" }]}>
            <Text style={styles.cardText}>Podcasts</Text>
            <Image
              source={require("../../../assets/musicImages/Podcast.png")}
              style={styles.cardImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.card, { backgroundColor: "#6b3ef5" }]}>
            <Text style={styles.cardText}>Live Events</Text>
            <Image
              source={require("../../../assets/musicImages/Live.png")}
              style={styles.cardImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.card, { backgroundColor: "#3457d5" }]}>
            <Text style={styles.cardText}>K-Pop ON! (온) Hub</Text>
            <Image
              source={require("../../../assets/musicImages/k-pop.png")}
              style={styles.cardImage}
            />
          </TouchableOpacity>
        </View>

        {/* Discover something new */}
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Discover something new
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.horizontalCard}>
            <Image
              source={require("../../../assets/musicImages/Secret.png")}
              style={styles.horizontalImage}
            />
            <Text style={styles.horizontalText}>#secret admirer</Text>
          </View>
          <View style={styles.horizontalCard}>
            <Image
              source={require("../../../assets/musicImages/SnowDrop.png")}
              style={styles.horizontalImage}
            />
            <Text style={styles.horizontalText}>#snowdrop</Text>
          </View>
          <View style={styles.horizontalCard}>
            <Image
              source={require("../../../assets/musicImages/SurfCrush.png")}
              style={styles.horizontalImage}
            />
            <Text style={styles.horizontalText}>#surf crush</Text>
          </View>
        </ScrollView>

        {/* Browse All */}
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Browse all
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  profileCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  profileText: { color: "white", fontWeight: "bold", fontSize: 18 },
  headerTitle: { fontSize: 24, fontWeight: "bold", flex: 1 },
  searchBar: {
    flexDirection: "row",
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  card: {
    width: "48%",
    height: 100,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 12,
    padding: 10,
  },
  cardText: { color: "white", fontSize: 16, fontWeight: "bold" },
  cardImage: {
    position: "absolute",
    width: 60,
    height: 60,
    right: 0,
    bottom: 0,
    borderRadius: 8,
    opacity: 0.7,
  },
  horizontalCard: {
    marginHorizontal: 10,
    position: "relative",
    borderRadius: 10,
    overflow: "hidden",
  },
  horizontalImage: {
    width: 120,
    height: 150,
    borderRadius: 10,
  },
  horizontalText: {
    position: "absolute",
    bottom: 10,
    left: 10,
    color: "white",
    fontWeight: "bold",
  },
});
