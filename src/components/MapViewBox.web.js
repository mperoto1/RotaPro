import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

export default function MapViewBox() {
  return (
    <View style={styles.webBox}>
      <Text style={styles.webTitle}>Mapa disponível no celular</Text>
      <Text style={styles.webText}>
        No navegador, o RotaPro continua funcionando sem o mapa real.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  webBox: {
    height: 280,
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  webTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 10,
  },
  webText: {
    color: COLORS.muted,
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});