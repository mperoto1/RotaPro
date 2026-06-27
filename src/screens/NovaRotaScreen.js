import React from "react";
import { SafeAreaView, View, Text, StyleSheet, ScrollView } from "react-native";

import Header from "../components/Header";
import AddMethodCard from "../components/AddMethodCard";

export default function NovaRotaScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Adicionar entregas</Text>
          <Text style={styles.sectionDescription}>
            Escolha como você quer adicionar os endereços da sua rota.
          </Text>
        </View>

        <AddMethodCard
          icon="pencil-outline"
          title="Digitar endereço"
          description="Adicionar uma entrega manualmente."
        />

        <AddMethodCard
          icon="clipboard-text-outline"
          title="Colar vários endereços"
          description="Cole uma lista com até 100 endereços, um por linha."
          onPress={() => navigation.navigate("ColarEnderecos")}
        />

        <AddMethodCard
          icon="camera-outline"
          title="Escanear etiqueta"
          description="Use a câmera do celular para ler o endereço do pacote."
        />

        <AddMethodCard
          icon="camera-burst"
          title="Escanear lote"
          description="Escaneie várias etiquetas em sequência para montar a rota."
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  scrollContent: {
    paddingHorizontal: 22,
    paddingBottom: 30,
  },

  section: {
    marginBottom: 22,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },

  sectionDescription: {
    color: "#94A3B8",
    fontSize: 15,
    lineHeight: 22,
  },
});