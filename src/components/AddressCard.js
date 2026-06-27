import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

export default function AddressCard({
  index,
  address,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.number}>
        <Text style={styles.numberText}>
          {index + 1}
        </Text>
      </View>

      <Text style={styles.address}>
        {address}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  number: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  numberText: {
    color: "#fff",
    fontWeight: "700",
  },

  address: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
  },
});