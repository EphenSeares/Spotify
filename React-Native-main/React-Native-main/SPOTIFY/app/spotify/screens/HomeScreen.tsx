import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
    Image,
    ImageSourcePropType,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

type RootDrawerParamList = {
  MainTabs: undefined;
};

export default function HomeScreen() {
  const navigation = useNavigation<DrawerNavigationProp<RootDrawerParamList>>();
  const [selectedFilter, setSelectedFilter] = useState("All");

  // 🎨 Get theme from Redux
  const theme = useSelector((state: RootState) => state.theme);
  const isDark = theme.mode === "dark";

  const filters = ["All", "Music", "Podcasts"];
  const playlists: { name: string; image: ImageSourcePropType }[] = [
    { name: "Asians", image: require("../../../assets/musicImages/Asians.png") },
    { name: "Chill Songs", image: require("../../../assets/musicImages/Chill.png") },
    { name: "LANY", image: require("../../../assets/musicImages/Lany.png") },
    { name: "Soda Pop", image: require("../../../assets/musicImages/Lofi.png") },
    { name: "lofi chill", image: require("../../../assets/musicImages/SodaPop.png") },
    { name: "Mundo", image: require("../../../assets/musicImages/Mundo.png") },
  ];

  const recents: { title: string; artist: string; image: ImageSourcePropType }[] = [
    {
      title: "Missin You Crazy",
      artist: "Russ",
      image: require("../../../assets/musicImages/Russ.png"),
    },
    {
      title: "back to friends",
      artist: "sombr",
      image: require("../../../assets/musicImages/Sombr.png"),
    },
    {
      title: "Tell Me It’s Not a Dream",
      artist: "10CM",
      image: require("../../../assets/musicImages/10cm.png"),
    },
  ];

  const dynamicStyles = styles(isDark, theme.accentColor);

  return (
    <ScrollView style={dynamicStyles.container}>
      {/* Top bar with profile and filters */}
      <View style={dynamicStyles.topBar}>
        <TouchableOpacity
          style={dynamicStyles.profileCircle}
          onPress={() => navigation.openDrawer()}
        >
          <Text style={dynamicStyles.profileLetter}>J</Text>
        </TouchableOpacity>

        <View style={dynamicStyles.filterRow}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                dynamicStyles.filterButton,
                selectedFilter === filter && dynamicStyles.filterActive,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  dynamicStyles.filterText,
                  selectedFilter === filter && dynamicStyles.filterTextActive,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Playlists */}
      <View style={dynamicStyles.playlistGrid}>
        {playlists.map((p, i) => (
          <View key={i} style={dynamicStyles.playlistCard}>
            <Image source={p.image} style={dynamicStyles.playlistImage} />
            <Text style={dynamicStyles.playlistText}>{p.name}</Text>
          </View>
        ))}
      </View>

      {/* Recent section */}
      <Text style={dynamicStyles.sectionTitle}>Your recent rotation</Text>

      {recents.map((song, index) => (
        <View key={index} style={dynamicStyles.recentRow}>
          <Image source={song.image} style={dynamicStyles.recentImage} />
          <View style={dynamicStyles.songInfo}>
            <Text style={dynamicStyles.songTitle}>{song.title}</Text>
            <Text style={dynamicStyles.songArtist}>{song.artist}</Text>
          </View>
          <Text style={dynamicStyles.greenDot}>●</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = (isDark: boolean, accent: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#000" : "#fff",
      paddingTop: 50,
      paddingHorizontal: 15,
    },
    topBar: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 20,
    },
    profileCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: accent,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 15,
    },
    profileLetter: {
      color: isDark ? "white" : "black",
      fontWeight: "bold",
      fontSize: 18,
    },
    filterRow: {
      flexDirection: "row",
      flex: 1,
    },
    filterButton: {
      borderRadius: 25,
      borderWidth: 1,
      borderColor: isDark ? "#333" : "#ccc",
      paddingVertical: 6,
      paddingHorizontal: 15,
      marginRight: 10,
    },
    filterText: {
      color: isDark ? "white" : "black",
      fontWeight: "600",
    },
    filterActive: {
      backgroundColor: accent,
    },
    filterTextActive: {
      color: "black",
    },
    playlistGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
    },
    playlistCard: {
      width: "48%",
      backgroundColor: isDark ? "#121212" : "#f2f2f2",
      borderRadius: 8,
      marginBottom: 15,
      overflow: "hidden",
    },
    playlistImage: {
      width: "100%",
      height: 100,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
    },
    playlistText: {
      color: isDark ? "white" : "black",
      fontWeight: "600",
      padding: 8,
    },
    sectionTitle: {
      color: isDark ? "white" : "black",
      fontSize: 18,
      fontWeight: "bold",
      marginTop: 10,
      marginBottom: 10,
    },
    recentRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 15,
    },
    recentImage: {
      width: 60,
      height: 60,
      borderRadius: 6,
      marginRight: 10,
    },
    songInfo: {
      flex: 1,
    },
    songTitle: {
      color: isDark ? "white" : "black",
      fontWeight: "bold",
    },
    songArtist: {
      color: isDark ? "gray" : "#444",
    },
    greenDot: {
      color: "#1DB954",
      fontSize: 20,
    },
  });
