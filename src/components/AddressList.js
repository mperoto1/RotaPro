import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";
import AddressCard from "./AddressCard";

export default function AddressList({
  addresses,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Endereços encontrados ({addresses.length})
      </Text>

      {addresses.map((item, index) => (
        <AddressCard
          key={index}
          index={index}
          address={item}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },

  title: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
});