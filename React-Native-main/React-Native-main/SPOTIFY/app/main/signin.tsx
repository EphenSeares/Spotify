import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

const SpotifySignup = () => {
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [dobDay, setDobDay] = useState("");
  const [dobMonth, setDobMonth] = useState("");
  const [dobYear, setDobYear] = useState("");
  const [gender, setGender] = useState("");

  const router = useRouter();

  const handleSignup = () => {
    router.push("/main/mainApp");
  };

  return (
    <LinearGradient
      colors={["#0a0a0a", "#000000"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      <Image
        source={{ uri: "https://cdn-icons-png.flaticon.com/512/174/174872.png" }}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join the world of music</Text>

      {/* INPUT FIELDS */}
      <View style={styles.card}>
        {/* Username */}
        <View style={styles.inputWrapper}>
          <AntDesign name="user" size={18} color="#1DB954" style={styles.icon} />
          <TextInput
            placeholder="Username"
            placeholderTextColor="#777"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
          />
        </View>

        {/* Full Name */}
        <View style={styles.inputWrapper}>
          <AntDesign name="idcard" size={18} color="#1DB954" style={styles.icon} />
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#777"
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
          />
        </View>

        {/* Password */}
        <View style={styles.inputWrapper}>
          <AntDesign name="lock1" size={18} color="#1DB954" style={styles.icon} />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#777"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* DOB */}
        <Text style={styles.sectionLabel}>Date of Birth</Text>
        <View style={styles.dobRow}>
          {["DD", "MM", "YY"].map((ph, index) => (
            <View key={index} style={styles.dobBox}>
              <TextInput
                style={styles.dobInput}
                placeholder={ph}
                placeholderTextColor="#777"
                maxLength={2}
                keyboardType="numeric"
                value={index === 0 ? dobDay : index === 1 ? dobMonth : dobYear}
                onChangeText={index === 0 ? setDobDay : index === 1 ? setDobMonth : setDobYear}
              />
            </View>
          ))}
        </View>

        {/* Gender */}
        <Text style={styles.sectionLabel}>Gender</Text>
        <View style={styles.genderRow}>
          {["Male", "Female", "Other"].map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.genderOption, gender === option && styles.genderSelected]}
              onPress={() => setGender(option)}
            >
              <Text style={styles.genderText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* BUTTON */}
      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.or}>or sign up with</Text>

      {/* SOCIAL */}
      <View style={styles.socialRow}>
        <View style={styles.socialIcon}>
          <FontAwesome name="facebook" size={22} color="white" />
        </View>
        <View style={styles.socialIcon}>
          <AntDesign name="google" size={22} color="white" />
        </View>
      </View>

      {/* LOGIN REDIRECT */}
      <TouchableOpacity onPress={() => router.push("/main/SpotifyLogin")}> 
        <Text style={styles.loginText}>
          Already have an account? <Text style={styles.loginLink}>Log In</Text>
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    justifyContent: "flex-start",
  },
  logo: {
    width: 95,
    height: 95,
    marginTop: 60,
    tintColor: "#1DB954",
  },
  title: {
    fontSize: 34,
    color: "white",
    fontWeight: "900",
    marginTop: 10,
  },
  subtitle: {
    color: "#aaa",
    fontSize: 14,
    marginBottom: 25,
  },
  card: {
    width: "100%",
    backgroundColor: "#0f0f0f",
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 18,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "white",
    fontSize: 15,
  },
  sectionLabel: {
    color: "#1DB954",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 5,
  },
  dobRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  dobBox: {
    width: 70,
    height: 50,
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  dobInput: {
    color: "white",
    fontSize: 15,
    textAlign: "center",
  },
  genderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  genderOption: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  genderSelected: {
    backgroundColor: "#1DB954",
  },
  genderText: {
    color: "white",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#1DB954",
    width: "100%",
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  or: {
    color: "#18d860",
    marginBottom: 10,
    marginTop: 5,
  },
  socialRow: {
    flexDirection: "row",
    marginBottom: 25,
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
  },
  loginText: {
    color: "#aaa",
  },
  loginLink: {
    color: "#1DB954",
    fontWeight: "bold",
  },
});

export default SpotifySignup;
