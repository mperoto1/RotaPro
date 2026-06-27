import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { COLORS } from "../constants/colors";
import { mockAddresses } from "../data/mockAddresses";
import { useCurrentLocation } from "../hooks/useCurrentLocation";
import { geocodeManyAddresses } from "../services/geocodingService";
import { getRoute } from "../services/routesService";
import MapViewBox from "../components/MapViewBox";
import RouteSummaryCard from "../components/RouteSummaryCard";

export default function MapScreen() {
  const { location, loadingLocation, locationError } = useCurrentLocation();

  const [stops, setStops] = useState([]);
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  async function handleGenerateRoute() {
    
    try {
      if (!location) {
        Alert.alert("Localização", "Sua localização ainda não foi encontrada.");
        return;
      }

      setLoadingRoute(true);
      setStatusMessage("Buscando endereços no Google...");

      const geocodedStops = [
  {
    address: "Praça do Teleférico, Barra Bonita - SP",
    formattedAddress: "Praça do Teleférico, Barra Bonita - SP",
    latitude: -22.4947,
    longitude: -48.5581,
  },
  {
    address: "Rua Primeiro de Março, Barra Bonita - SP",
    formattedAddress: "Rua Primeiro de Março, Barra Bonita - SP",
    latitude: -22.4918,
    longitude: -48.5572,
  },
  {
    address: "Avenida Pedro Ometto, Barra Bonita - SP",
    formattedAddress: "Avenida Pedro Ometto, Barra Bonita - SP",
    latitude: -22.4974,
    longitude: -48.5529,
  },
  {
    address: "Rua Salvador de Toledo, Barra Bonita - SP",
    formattedAddress: "Rua Salvador de Toledo, Barra Bonita - SP",
    latitude: -22.4899,
    longitude: -48.5608,
  },
];

      setStatusMessage("Calculando melhor rota...");

      const origin = location;
      const destination = geocodedStops[geocodedStops.length - 1];
      const waypoints = geocodedStops.slice(0, -1);

      const route = {
  coordinates: [origin, ...geocodedStops],
  distance: 6200,
  duration: 1080,
};

      setStops(geocodedStops);
      setRouteCoordinates(route.coordinates);
      setDistance(route.distance);
      setDuration(route.duration);
      setStatusMessage("Rota gerada com sucesso!");
    } catch (error) {
      setStatusMessage("");
      alert(error.message || "Erro ao gerar rota.");
    } finally {
      setLoadingRoute(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>RotaPro</Text>
      <Text style={styles.subtitle}>
        Google Maps, geocodificação e rota automática
      </Text>

      {loadingLocation ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator color={COLORS.primary} />
          <Text style={styles.loadingText}>Buscando sua localização...</Text>
        </View>
      ) : (
        <>
          {locationError && <Text style={styles.error}>{locationError}</Text>}

          <MapViewBox
            currentLocation={location}
            stops={stops}
            routeCoordinates={routeCoordinates}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleGenerateRoute}
            disabled={loadingRoute}
          >
            {loadingRoute ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Gerar rota teste</Text>
            )}
          </TouchableOpacity>

          {statusMessage ? (
            <Text style={styles.status}>{statusMessage}</Text>
          ) : null}

          {routeCoordinates.length > 0 && (
            <RouteSummaryCard
              distance={distance}
              duration={duration}
              totalStops={stops.length}
            />
          )}

          {stops.length > 0 && (
            <View style={styles.listCard}>
              <Text style={styles.listTitle}>Paradas encontradas</Text>

              {stops.map((stop, index) => (
                <View key={`${stop.address}-${index}`} style={styles.stopItem}>
                  <Text style={styles.stopNumber}>{index + 1}</Text>
                  <View style={styles.stopTextBox}>
                    <Text style={styles.stopAddress}>{stop.address}</Text>
                    <Text style={styles.stopFormatted}>
                      {stop.formattedAddress}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
    gap: 18,
  },
  title: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: "800",
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 16,
    marginBottom: 4,
  },
  loadingBox: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 18,
    alignItems: "center",
    gap: 10,
  },
  loadingText: {
    color: COLORS.muted,
  },
  error: {
    color: COLORS.danger,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
  status: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
  },
  listCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  listTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 14,
  },
  stopItem: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  stopNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    color: "#fff",
    textAlign: "center",
    lineHeight: 28,
    fontWeight: "800",
  },
  stopTextBox: {
    flex: 1,
  },
  stopAddress: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },
  stopFormatted: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 4,
  },
});