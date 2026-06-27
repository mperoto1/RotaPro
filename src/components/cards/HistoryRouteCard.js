import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../../constants/colors";

function formatDate(dateString) {
  const date = new Date(dateString);

  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryRouteCard({ route, onOpen, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.date}>{formatDate(route.createdAt)}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>📦 Entregas</Text>
        <Text style={styles.value}>{route.summary?.totalStops || 0}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>📏 Distância</Text>
        <Text style={styles.value}>{route.summary?.distanceKm || 0} km</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>⏱ Tempo</Text>
        <Text style={styles.value}>{route.summary?.durationMinutes || 0} min</Text>
      </View>

      <TouchableOpacity style={styles.openButton} onPress={onOpen}>
        <Text style={styles.openText}>Abrir rota</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
        <Text style={styles.deleteText}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 14,
  },

  date: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 12,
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
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: "800",
  },

  openButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 12,
  },

  openText: {
    color: "#fff",
    fontWeight: "800",
  },

  deleteButton: {
    borderWidth: 1,
    borderColor: "#EF4444",
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 10,
  },

  deleteText: {
    color: "#EF4444",
    fontWeight: "800",
  },
});