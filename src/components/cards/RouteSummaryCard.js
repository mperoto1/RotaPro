import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export default function RouteSummaryCard({ summary }) {
  return (
    <View style={styles.card}>
      <View style={styles.item}>
        <Text style={styles.label}>📦 Entregas</Text>
        <Text style={styles.value}>{summary.totalStops}</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.label}>📏 Distância</Text>
        <Text style={styles.value}>{summary.distanceKm} km</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.label}>⏱ Tempo</Text>
        <Text style={styles.value}>{summary.durationMinutes} min</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 16,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  label: {
    color: COLORS.muted,
    fontSize: 15,
  },

  value: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: "800",
  },
});