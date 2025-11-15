import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function EditProfileScreen({ route, navigation }: any) {
  const { profileData, setProfileData } = route.params;

  const [username, setUsername] = useState(profileData.username);
  const [email, setEmail] = useState(profileData.email);
  const [genre, setGenre] = useState(profileData.genre);

  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");

  const genres = ["Pop", "Rock", "Jazz", "Classical", "Hip-Hop"];

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSave = () => {
    let valid = true;

    if (!username.trim()) {
      setUsernameError("Username is required");
      valid = false;
    } else {
      setUsernameError("");
    }

    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError("Enter a valid email address");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!valid) return;

    setProfileData({ username, email, genre });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 🔙 Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.header}>Edit Profile</Text>

        {/* Username */}
        <TextInput
          placeholder="Username"
          placeholderTextColor="#888"
          style={[styles.input, usernameError ? styles.inputError : null]}
          value={username}
          onChangeText={setUsername}
        />
        {usernameError ? <Text style={styles.errorText}>{usernameError}</Text> : null}

        {/* Email */}
        <TextInput
          placeholder="Email"
          placeholderTextColor="#888"
          style={[styles.input, emailError ? styles.inputError : null]}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

        {/* Genre selection */}
        <View style={styles.genreContainer}>
          {genres.map((g) => (
            <TouchableOpacity
              key={g}
              onPress={() => setGenre(g)}
              style={[
                styles.genreButton,
                genre === g && styles.selectedGenreButton,
              ]}
            >
              <Text
                style={[
                  styles.genreText,
                  genre === g && styles.selectedGenreText,
                ]}
              >
                {g}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    padding: 20,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  backText: {
    color: "white",
    fontSize: 16,
    marginLeft: 5,
  },
  header: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#1A1A1A",
    color: "white",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "transparent",
  },
  inputError: {
    borderColor: "red",
  },
  errorText: {
    color: "red",
    fontSize: 14,
    marginBottom: 8,
    marginLeft: 4,
  },
  genreContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 10,
  },
  genreButton: {
    borderWidth: 1,
    borderColor: "#1DB954",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    margin: 5,
  },
  selectedGenreButton: {
    backgroundColor: "#1DB954",
  },
  genreText: {
    color: "#1DB954",
    fontWeight: "500",
  },
  selectedGenreText: {
    color: "white",
  },
  saveButton: {
    backgroundColor: "#1DB954",
    borderRadius: 25,
    paddingVertical: 12,
    marginTop: 20,
  },
  saveButtonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});
