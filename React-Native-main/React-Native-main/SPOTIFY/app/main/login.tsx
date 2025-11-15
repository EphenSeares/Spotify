import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

const SpotifyLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleSignIn = () => {
    router.push("/main/mainApp");
  };

  return (
    <LinearGradient
      colors={["#0d0d0d", "#1a1a1a", "#000000"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <View style={styles.headerContainer}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/174/174872.png" }}
          style={styles.logo}
        />
        <Text style={styles.title}>Spotify</Text>
        <Text style={styles.subtitle}>Feel the rhythm. Login to continue.</Text>
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.inputLabel}>Username</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Enter username"
            placeholderTextColor="#7a7a7a"
            value={username}
            onChangeText={setUsername}
          />
        </View>

        <Text style={styles.inputLabel}>Password</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Enter password"
            placeholderTextColor="#7a7a7a"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={handleSignIn}>
          <LinearGradient
            colors={["#1DB954", "#19a94b", "#128c39"]}
            style={styles.gradientButton}
          >
            <Text style={styles.loginText}>Log In</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <Text style={styles.or}>Or continue with</Text>

      <View style={styles.socialContainer}>
        <View style={styles.socialIcon}><FontAwesome name="facebook" size={22} color="white" /></View>
        <View style={styles.socialIcon}><AntDesign name="google" size={22} color="white" /></View>
      </View>

      <TouchableOpacity onPress={() => router.push("/main/SpotifySignup")}>
        <Text style={styles.signup}>Don't have an account? <Text style={styles.signupLink}>Sign up</Text></Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 20,
    paddingTop: 80,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 110,
    height: 110,
    tintColor: "#1DB954",
    marginBottom: 10,
  },
  title: {
    fontSize: 36,
    color: "white",
    fontWeight: "900",
    letterSpacing: 1,
  },
  subtitle: {
    color: "#7a7a7a",
    fontSize: 14,
    marginTop: 5,
  },
  inputCard: {
    width: "100%",
    backgroundColor: "#111",
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
    shadowColor: "#1DB954",
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  inputLabel: {
    color: "#cfcfcf",
    marginBottom: 5,
    fontSize: 13,
  },
  inputWrapper: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
    height: 45,
    justifyContent: "center",
  },
  input: {
    color: "white",
  },
  forgot: {
    color: "#1DB954",
    alignSelf: "flex-end",
    marginBottom: 20,
    fontSize: 12,
  },
  loginButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  gradientButton: {
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  or: {
    color: "#4f4f4f",
    marginBottom: 10,
  },
  socialContainer: {
    flexDirection: "row",
    marginBottom: 30,
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 12,
  },
  signup: {
    color: "#919191",
  },
  signupLink: {
    color: "#1DB954",
    fontWeight: "bold",
  },
});

export default SpotifyLogin;
