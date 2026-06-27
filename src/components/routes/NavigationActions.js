import React from "react";
import { View, StyleSheet } from "react-native";

import NavigateButton from "../buttons/NavigateButton";

export default function NavigationActions({
  onNavigate,
  disabled,
}) {
  return (
    <View style={styles.container}>
      <NavigateButton
        onPress={onNavigate}
        disabled={disabled}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
});