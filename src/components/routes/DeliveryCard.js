import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";
import { DELIVERY_STATUS } from "../../constants/deliveryStatus";

export default function DeliveryCard({ delivery }) {
  const statusText = {
    [DELIVERY_STATUS.PENDING]: "⏳ Pendente",
    [DELIVERY_STATUS.GEOCODING]: "📡 Geocodificando",
    [DELIVERY_STATUS.READY]: "✅ Geocodificada",
    [DELIVERY_STATUS.ERROR]: "❌ Erro",
  };

  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{delivery.order}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.address}>{delivery.address}</Text>

        <Text style={styles.status}>
          {statusText[delivery.status] || delivery.status}
        </Text>

        {delivery.latitude != null && delivery.longitude != null && (
          <>
            <Text style={styles.info}>
              📍 {delivery.latitude.toFixed(5)}, {delivery.longitude.toFixed(5)}
            </Text>

            <Text style={styles.info}>
              Precisão: {delivery.precision || "-"}
            </Text>
          </>
        )}

        {delivery.errorMessage && (
          <Text style={styles.error}>
            {delivery.errorMessage}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 10,
  },

  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "800",
  },

  content: {
    flex: 1,
  },

  address: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },

  status: {
    color: COLORS.primary,
    marginTop: 4,
    fontWeight: "700",
  },

  info: {
    color: COLORS.muted,
    marginTop: 2,
    fontSize: 12,
  },

  error: {
    color: "#EF4444",
    marginTop: 6,
    fontSize: 12,
  },
});