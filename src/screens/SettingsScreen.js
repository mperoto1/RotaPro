import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configurações</Text>

      <Text style={styles.text}>
        Aqui ficarão as preferências do RotaPro.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: "800",
  },

  text: {
    color: COLORS.muted,
    fontSize: 16,
    marginTop: 12,
    textAlign: "center",
  },
});