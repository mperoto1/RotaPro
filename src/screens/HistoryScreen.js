import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { COLORS } from "../constants/colors";
import HistoryRouteCard from "../components/cards/HistoryRouteCard";
import {
  getRouteHistory,
  deleteRouteHistory,
} from "../services/storage/historyService";

export default function HistoryScreen() {
  const [routes, setRoutes] = useState([]);

  async function loadHistory() {
    const history = await getRouteHistory();
    setRoutes(history);
  }

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  async function handleDelete(routeId) {
    Alert.alert(
      "Excluir rota",
      "Deseja realmente excluir esta rota?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            const history = await deleteRouteHistory(routeId);
            setRoutes(history);
          },
        },
      ]
    );
  }

  function handleOpen(route) {
    Alert.alert(
      "Próxima Sprint",
      "Na próxima sprint esta rota será carregada novamente."
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico</Text>

      {routes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>
            Nenhuma rota salva.
          </Text>

          <Text style={styles.emptyText}>
            Gere uma rota para começar seu histórico.
          </Text>
        </View>
      ) : (
        <FlatList
          data={routes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HistoryRouteCard
              route={item}
              onOpen={() => handleOpen(item)}
              onDelete={() => handleDelete(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },

  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "900",
    marginBottom: 20,
  },

  empty: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 8,
  },

  emptyText: {
    color: COLORS.muted,
    lineHeight: 22,
  },
});