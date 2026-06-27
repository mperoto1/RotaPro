import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

function formatKm(meters) {
  return `${(meters / 1000).toFixed(1)} km`;
}

function formatMinutes(seconds) {
  return `${Math.round(seconds / 60)} min`;
}

export default function RouteSummaryCard({ distance, duration, totalStops }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Resumo da rota</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Entregas</Text>
        <Text style={styles.value}>{totalStops}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Distância</Text>
        <Text style={styles.value}>{formatKm(distance)}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Tempo estimado</Text>
        <Text style={styles.value}>{formatMinutes(duration)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  label: {
    color: COLORS.muted,
    fontSize: 15,
  },
  value: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },
});