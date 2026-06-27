import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import ProgressBar from "../components/ProgressBar";
import RouteSummaryCard from "../components/cards/RouteSummaryCard";
import RouteActions from "../components/routes/RouteActions";
import DeliveryList from "../components/routes/DeliveryList";
import NavigationActions from "../components/routes/NavigationActions";

import { COLORS } from "../constants/colors";
import { useRouteContext } from "../context/RouteContext";
import { useDeliveries } from "../hooks/useDeliveries";
import { geocodeDeliveries } from "../services/google/geocodingEngine";
import { optimizeRoute } from "../services/route/routeOptimizer";
import { buildRouteSummary } from "../services/route/routeSummary";
import { openGoogleMaps } from "../services/route/routeLinkBuilder";
import { saveRouteHistory } from "../services/storage/historyService";

export default function RoutesScreen() {
  const {
    importedAddresses,
    geocodedDeliveries,
    optimizedRoute,
    saveGeocodedDeliveries,
    saveOptimizedRoute,
  } = useRouteContext();

  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const pendingDeliveries = useDeliveries(importedAddresses);

  let deliveries = pendingDeliveries;

  if (geocodedDeliveries.length > 0) {
    deliveries = geocodedDeliveries;
  }

  if (optimizedRoute?.deliveries?.length > 0) {
    deliveries = optimizedRoute.deliveries;
  }

  async function handleGeocode() {
    try {
      setLoading(true);
      setProgress(0);

      const result = await geocodeDeliveries(pendingDeliveries, (current) => {
        setProgress(current);
      });

      saveGeocodedDeliveries(result);
    } catch (error) {
      alert("Erro ao geocodificar endereços.");
    } finally {
      setLoading(false);
    }
  }

  async function handleOptimize() {
    if (geocodedDeliveries.length === 0) {
      alert("Primeiro geocodifique as entregas.");
      return;
    }

    const optimized = optimizeRoute(geocodedDeliveries);
    const summary = buildRouteSummary(optimized);

    const route = {
      deliveries: optimized,
      summary,
    };

    saveOptimizedRoute(route);

    await saveRouteHistory(route);

    alert("Rota otimizada e salva no histórico.");
  }

  async function handleNavigate() {
    try {
      if (!optimizedRoute?.deliveries?.length) {
        alert("Primeiro otimize a rota.");
        return;
      }

      await openGoogleMaps(optimizedRoute.deliveries);
    } catch (error) {
      alert(error.message || "Não foi possível abrir o Google Maps.");
    }
  }

  return (
    <View style={[styles.container, styles.content]}>
      <Text style={styles.title}>Rotas</Text>

      {deliveries.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>Nenhum endereço importado</Text>

          <Text style={styles.emptyText}>
            Vá até a aba Importar, cole os endereços e toque em "Gerar Melhor Rota".
          </Text>
        </View>
      ) : (
        <>
          {optimizedRoute?.summary ? (
            <RouteSummaryCard summary={optimizedRoute.summary} />
          ) : (
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Entregas carregadas</Text>
              <Text style={styles.summaryNumber}>{deliveries.length}</Text>
            </View>
          )}

          {loading && (
            <ProgressBar
              current={progress}
              total={pendingDeliveries.length}
              label="Geocodificando entregas..."
            />
          )}

          <RouteActions
            loading={loading}
            onGeocode={handleGeocode}
            onOptimize={handleOptimize}
            hasDeliveries={deliveries.length > 0}
          />

          <NavigationActions
            onNavigate={handleNavigate}
            disabled={!optimizedRoute?.deliveries?.length}
          />

          <View style={{ flex: 1 }}>
            <DeliveryList deliveries={deliveries} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 20,
    paddingBottom: 100,
  },

  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "900",
    marginBottom: 20,
  },

  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },

  emptyText: {
    color: COLORS.muted,
    lineHeight: 22,
  },

  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  summaryTitle: {
    color: COLORS.muted,
    fontSize: 15,
  },

  summaryNumber: {
    color: COLORS.primary,
    fontSize: 42,
    fontWeight: "900",
    marginTop: 8,
  },
});