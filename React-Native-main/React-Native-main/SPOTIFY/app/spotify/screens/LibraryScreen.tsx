import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useReducer, useState } from "react";
import {
    Alert,
    Image,
    Keyboard,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated";
import uuid from "react-native-uuid";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store"; // ✅ adjust if needed

/* -------------------------
   Types
   ------------------------- */
type Song = {
  id: string;
  name: string;
  addedAt: number;
};

type HistoryState = {
  past: Song[][];
  present: Song[];
  future: Song[][];
};

type Action =
  | { type: "ADD"; payload: Song }
  | { type: "REMOVE"; payload: string }
  | { type: "CLEAR" }
  | { type: "SET"; payload: Song[] }
  | { type: "UNDO" }
  | { type: "REDO" };

/* -------------------------
   Reducer
   ------------------------- */
function historyReducer(state: HistoryState, action: Action): HistoryState {
  const { past, present, future } = state;
  switch (action.type) {
    case "ADD":
      return { past: [...past, present], present: [...present, action.payload], future: [] };
    case "REMOVE":
      return { past: [...past, present], present: present.filter(s => s.id !== action.payload), future: [] };
    case "CLEAR":
      return present.length ? { past: [...past, present], present: [], future: [] } : state;
    case "SET":
      return { past: [], present: action.payload, future: [] };
    case "UNDO":
      if (!past.length) return state;
      return { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] };
    case "REDO":
      if (!future.length) return state;
      return { past: [...past, present], present: future[0], future: future.slice(1) };
    default:
      return state;
  }
}

/* -------------------------
   Storage Key
   ------------------------- */
const STORAGE_KEY = "@my_playlist_state_v1";

/* -------------------------
   Component
   ------------------------- */
export default function LibraryScreen() {
  const theme = useSelector((state: RootState) => state.theme);
  const isDark = theme.mode === "dark";

  const [state, dispatch] = useReducer(historyReducer, { past: [], present: [], future: [] });
  const [songInput, setSongInput] = useState("");
  const [loading, setLoading] = useState(true);

  // load and save
  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as HistoryState;
        if (parsed && Array.isArray(parsed.present)) dispatch({ type: "SET", payload: parsed.present });
      }
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const handleAdd = () => {
    const trimmed = songInput.trim();
    if (!trimmed) return;
    const newSong: Song = { id: String(uuid.v4()), name: trimmed, addedAt: Date.now() };
    dispatch({ type: "ADD", payload: newSong });
    setSongInput("");
    Keyboard.dismiss();
  };

  const handleRemove = (id: string) => dispatch({ type: "REMOVE", payload: id });
  const handleClear = () =>
    state.present.length &&
    Alert.alert("Clear playlist", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: () => dispatch({ type: "CLEAR" }) },
    ]);
  const handleUndo = () => dispatch({ type: "UNDO" });
  const handleRedo = () => dispatch({ type: "REDO" });

  // 🎨 theme colors
  const bg = isDark ? "#000" : "#fff";
  const card = isDark ? "#111" : "#f4f4f4";
  const text = isDark ? "#fff" : "#000";
  const sub = isDark ? "#999" : "#555";
  const accent = theme.accentColor;

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.profileCircle, { backgroundColor: accent }]}>
          <Text style={styles.profileText}>J</Text>
        </View>
        <Text style={[styles.headerTitle, { color: text }]}>Your Library</Text>
        <View style={styles.icons}>
          <Ionicons name="search-outline" size={22} color={text} style={{ marginRight: 20 }} />
          <Ionicons name="add-outline" size={24} color={text} />
        </View>
      </View>

      {/* Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={[styles.button, { backgroundColor: card }]}>
          <Text style={[styles.buttonText, { color: text }]}>Playlists</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: card }]}>
          <Text style={[styles.buttonText, { color: text }]}>Artists</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Lists */}
        <View style={styles.listItem}>
          <Image source={require("../../../assets/musicImages/Asians.png")} style={styles.image} />
          <View>
            <Text style={[styles.title, { color: text }]}>Asians</Text>
            <Text style={[styles.subtitle, { color: sub }]}>Playlist • Justin Bryson Y. Mepiesa</Text>
          </View>
        </View>

        <View style={styles.listItem}>
          <Image source={require("../../../assets/musicImages/Cool.png")} style={styles.image} />
          <View>
            <Text style={[styles.title, { color: text }]}>Cool ASF</Text>
            <Text style={[styles.subtitle, { color: sub }]}>Playlist • Justin Bryson Y. Mepiesa</Text>
          </View>
        </View>

        <View style={styles.listItem}>
          <Image source={require("../../../assets/musicImages/Jroa.png")} style={styles.artistImage} />
          <View>
            <Text style={[styles.title, { color: text }]}>John Roa</Text>
            <Text style={[styles.subtitle, { color: sub }]}>Artist</Text>
          </View>
        </View>

        <View style={styles.listItem}>
          <Image source={require("../../../assets/musicImages/Anery.png")} style={styles.artistImage} />
          <View>
            <Text style={[styles.title, { color: text }]}>Arthur Nery</Text>
            <Text style={[styles.subtitle, { color: sub }]}>Artist</Text>
          </View>
        </View>

        <View style={styles.listItem}>
          <Image source={require("../../../assets/musicImages/Adie.png")} style={styles.artistImage} />
          <View>
            <Text style={[styles.title, { color: text }]}>Adie</Text>
            <Text style={[styles.subtitle, { color: sub }]}>Artist</Text>
          </View>
        </View>

        {/* Playlist Section */}
        <View style={styles.playlistHeader}>
          <Text style={[styles.playlistTitle, { color: text }]}>My Playlist</Text>
          <View style={styles.playlistControls}>
            <TouchableOpacity onPress={handleUndo} style={styles.iconButton} disabled={!state.past.length}>
              <Ionicons name="arrow-undo-outline" size={20} color={!state.past.length ? sub : text} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleRedo} style={styles.iconButton} disabled={!state.future.length}>
              <Ionicons name="arrow-redo-outline" size={20} color={!state.future.length ? sub : text} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleClear} style={styles.iconButton}>
              <Ionicons name="trash-outline" size={20} color={text} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.addRow}>
          <TextInput
            placeholder="Add a song..."
            placeholderTextColor={sub}
            value={songInput}
            onChangeText={setSongInput}
            style={[styles.input, { backgroundColor: card, color: text }]}
            onSubmitEditing={handleAdd}
            returnKeyType="done"
          />
          <TouchableOpacity style={[styles.addBtn, { backgroundColor: accent }]} onPress={handleAdd}>
            <Ionicons name="add" size={20} color="white" />
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 12, paddingHorizontal: 20 }}>
          {loading ? (
            <Text style={{ color: sub }}>Loading playlist...</Text>
          ) : state.present.length === 0 ? (
            <Text style={{ color: sub }}>Your playlist is empty. Add some songs!</Text>
          ) : null}

          {state.present.map((song) => (
            <Animated.View
              key={song.id}
              entering={FadeIn.duration(220)}
              exiting={FadeOut.duration(180)}
              layout={Layout.springify()}
              style={[styles.songRow, { backgroundColor: card }]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.songName, { color: text }]}>{song.name}</Text>
                <Text style={[styles.songMeta, { color: sub }]}>{new Date(song.addedAt).toLocaleString()}</Text>
              </View>
              <TouchableOpacity
                onPress={() => handleRemove(song.id)}
                style={[styles.removeBtn, { backgroundColor: isDark ? "#222" : "#ddd" }]}
              >
                <Ionicons name="trash-outline" size={20} color={text} />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/* -------------------------
   Styles
   ------------------------- */
const styles = StyleSheet.create({
  // 🌆 Layout
  container: {
    flex: 1,
    paddingTop: 60,
  },

  // 🧭 Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  profileCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  profileText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  headerTitle: {
    flex: 1,
    fontSize: 24,
    fontWeight: "bold",
  },
  icons: {
    flexDirection: "row",
    alignItems: "center",
  },

  // 🔘 Buttons
  buttonsContainer: {
    flexDirection: "row",
    marginTop: 20,
    paddingHorizontal: 20,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
  },
  buttonText: {
    fontWeight: "500",
  },
  iconButton: {
    marginLeft: 10,
    padding: 8,
    borderRadius: 8,
  },
  addBtn: {
    marginLeft: 10,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  removeBtn: {
    marginLeft: 12,
    padding: 8,
    borderRadius: 8,
  },

  // 🎧 List & Playlist
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginVertical: 10,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 4,
    marginRight: 12,
  },
  artistImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
  },
  subtitle: {
    fontSize: 13,
  },
  playlistHeader: {
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  playlistTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  playlistControls: {
    flexDirection: "row",
    alignItems: "center",
  },

  // ➕ Add Row
  addRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: 10,
    alignItems: "center",
  },

  // 📝 Input
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 15,
  },

  // 🎵 Songs
  songRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  songName: {
    fontSize: 15,
    fontWeight: "500",
  },
  songMeta: {
    fontSize: 11,
    marginTop: 4,
  },
});

