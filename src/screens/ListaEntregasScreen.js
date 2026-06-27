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

export default function ListaEntregasScreen({ navigation }) {
  const { enderecos, limparEnderecos } = useRouteData();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="map-marker-path"
            size={36}
            color="#60A5FA"
          />

          <Text style={styles.title}>Lista de Entregas</Text>

          <Text style={styles.subtitle}>
            {enderecos.length} entrega(s) nesta rota
          </Text>
        </View>

        {enderecos.length === 0 ? (
          <View style={styles.emptyBox}>
            <MaterialCommunityIcons
              name="clipboard-remove-outline"
              size={70}
              color="#475569"
            />

            <Text style={styles.emptyTitle}>
              Nenhum endereço cadastrado
            </Text>

            <Text style={styles.emptyText}>
              Volte para a tela anterior e adicione alguns endereços.
            </Text>
          </View>
        ) : (
          enderecos.map((endereco, index) => (
            <View key={index} style={styles.card}>
              <View style={styles.numberBox}>
                <Text style={styles.number}>{index + 1}</Text>
              </View>

              <Text style={styles.address}>{endereco}</Text>
            </View>
          ))
        )}

        {enderecos.length > 0 && (
          <>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("RotaCalculada")}
>
              <Text style={styles.buttonText}>
               Calcular Melhor Rota
              </Text>
             </TouchableOpacity>

            <TouchableOpacity
              style={styles.clearButton}
              onPress={limparEnderecos}
            >
              <Text style={styles.clearButtonText}>
                Limpar Lista
              </Text>
            </TouchableOpacity>
          </>
        )}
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
    marginBottom: 24,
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

  emptyBox: {
    marginTop: 60,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
  },

  emptyText: {
    color: "#94A3B8",
    fontSize: 15,
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
    paddingHorizontal: 20,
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

  address: {
    color: "#E2E8F0",
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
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

  clearButton: {
    backgroundColor: "#334155",
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
  },

  clearButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});