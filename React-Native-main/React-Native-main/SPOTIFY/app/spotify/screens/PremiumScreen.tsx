import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function PremiumScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is Premium</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "black" },
  text: { color: "#1DB954", fontSize: 20, fontWeight: "bold" },
});
