import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/colors";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>RotaPro</Text>

      <Text style={styles.version}>Versão Alpha 0.1</Text>

      <View style={styles.heroCard}>
        <Text style={styles.heroTitle}>Nova Rota</Text>

        <Text style={styles.heroText}>
          Importe até 200 endereços e deixe o RotaPro organizar a melhor sequência
          para suas entregas.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Importar")}
        >
          <Text style={styles.buttonText}>Começar agora</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.number}>200</Text>
          <Text style={styles.label}>Endereços</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>GPS</Text>
          <Text style={styles.label}>Google</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>IA</Text>
          <Text style={styles.label}>OCR</Text>
        </View>
      </View>

      <View style={styles.footerCard}>
        <Text style={styles.footerTitle}>Próxima etapa</Text>

        <Text style={styles.footerText}>
          Conectar o Google Maps para gerar rotas reais e abrir diretamente na
          navegação.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },

  logo: {
    color: COLORS.text,
    fontSize: 38,
    fontWeight: "900",
    marginTop: 20,
  },

  version: {
    color: COLORS.muted,
    marginBottom: 25,
  },

  heroCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  heroTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "900",
    marginBottom: 10,
  },

  heroText: {
    color: COLORS.muted,
    lineHeight: 22,
    marginBottom: 20,
  },

  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },

  statsRow: {
    flexDirection: "row",
    marginTop: 20,
    gap: 10,
  },

  stat: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  number: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: "900",
  },

  label: {
    color: COLORS.muted,
    marginTop: 6,
  },

  footerCard: {
    marginTop: 20,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  footerTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 10,
  },

  footerText: {
    color: COLORS.muted,
    lineHeight: 22,
  },
});