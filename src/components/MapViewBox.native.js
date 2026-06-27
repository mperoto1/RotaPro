import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import { COLORS } from "../constants/colors";

export default function MapViewBox({ currentLocation, stops, routeCoordinates }) {
  const initialRegion = {
    latitude: currentLocation?.latitude || -22.4947,
    longitude: currentLocation?.longitude || -48.5581,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  if (Platform.OS === "web") {
    return (
      <View style={styles.webBox}>
        <Text style={styles.webTitle}>Mapa disponível no celular</Text>
        <Text style={styles.webText}>
          No navegador, o RotaPro mostra a rota em modo teste. O mapa real abre no app Expo Go.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={initialRegion}>
        {currentLocation && (
          <Marker coordinate={currentLocation} title="Você" pinColor="green" />
        )}

        {stops.map((stop, index) => (
          <Marker
            key={`${stop.address}-${index}`}
            coordinate={{
              latitude: stop.latitude,
              longitude: stop.longitude,
            }}
            title={`Entrega ${index + 1}`}
            description={stop.formattedAddress || stop.address}
          />
        ))}

        {routeCoordinates.length > 0 && (
          <Polyline
            coordinates={routeCoordinates}
            strokeWidth={5}
            strokeColor={COLORS.primary}
          />
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 360,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  map: {
    flex: 1,
  },
  webBox: {
    height: 280,
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  webTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 10,
  },
  webText: {
    color: COLORS.muted,
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});