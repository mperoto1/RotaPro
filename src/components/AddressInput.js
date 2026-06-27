import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { COLORS } from "../constants/colors";

export default function AddressInput({
  value,
  onChangeText,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Cole aqui seus endereços
      </Text>

      <TextInput
        style={styles.input}
        multiline
        placeholder="Exemplo:

Rua A, 120
Rua B, 35
Rua C, 810
..."
        placeholderTextColor={COLORS.muted}
        value={value}
        onChangeText={onChangeText}
        textAlignVertical="top"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },

  label: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
  },

  input: {
    backgroundColor: COLORS.card,
    color: COLORS.text,
    minHeight: 220,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    fontSize: 16,
  },
});