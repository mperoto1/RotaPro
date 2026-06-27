import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export default function NavigateButton({
  onPress,
  disabled,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>
        🧭 Iniciar Navegação
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#16A34A",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 16,
  },

  disabled: {
    opacity: 0.5,
  },

  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
});