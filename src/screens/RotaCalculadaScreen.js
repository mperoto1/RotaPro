import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useRouteData } from "../context/RouteContext";

export default function RotaCalculadaScreen() {
  const { enderecos } = useRouteData();

  const rotaSimulada = [...enderecos].sort();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="route"
            size={38}
            color="#60A5FA"
          />

          <Text style={styles.title}>Melhor Rota</Text>

          <Text style={styles.subtitle}>
            Sequência sugerida para suas entregas.
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Resumo da rota</Text>
          <Text style={styles.infoText}>
            {rotaSimulada.length} entrega(s) organizadas
          </Text>
        </View>

        {rotaSimulada.map((endereco, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.numberBox}>
              <Text style={styles.number}>{index + 1}</Text>
            </View>

            <View style={styles.addressBox}>
              <Text style={styles.address}>{endereco}</Text>
              <Text style={styles.status}>Aguardando integração com mapa</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.button} activeOpacity={0.85}>
          <Text style={styles.buttonText}>Abrir no Mapa</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  content: {
    padding: 22,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 22,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 12,
  },

  subtitle: {
    color: "#94A3B8",
    fontSize: 15,
    marginTop: 8,
  },

  infoBox: {
    backgroundColor: "#172554",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },

  infoTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },

  infoText: {
    color: "#BFDBFE",
    fontSize: 15,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  numberBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  number: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  addressBox: {
    flex: 1,
  },

  address: {
    color: "#E2E8F0",
    fontSize: 15,
    lineHeight: 22,
  },

  status: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 4,
  },

  button: {
    backgroundColor: "#2563EB",
    height: 58,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 18,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});