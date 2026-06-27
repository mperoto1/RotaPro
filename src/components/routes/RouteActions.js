import React from "react";
import { View, StyleSheet } from "react-native";

import OptimizeRouteButton from "../buttons/OptimizeRouteButton";
import PrimaryButton from "../PrimaryButton";

export default function RouteActions({
  loading,
  onGeocode,
  onOptimize,
  hasDeliveries,
}) {
  return (
    <View style={styles.container}>
      <PrimaryButton
        title={loading ? "Geocodificando..." : "Geocodificar entregas"}
        onPress={onGeocode}
        disabled={loading || !hasDeliveries}
      />

      <OptimizeRouteButton
        onPress={onOptimize}
        disabled={loading || !hasDeliveries}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
});