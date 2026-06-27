import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

import AddressInput from "../components/AddressInput";
import AddressList from "../components/AddressList";
import PrimaryButton from "../components/PrimaryButton";

import { COLORS } from "../constants/colors";
import { APP_CONFIG } from "../constants/appConfig";
import { useAddressParser } from "../hooks/useAddressParser";
import { validateAddresses } from "../services/addressValidator";
import { validateImport } from "../services/import/importValidator";
import { useRouteContext } from "../context/RouteContext";

export default function ImportScreen({ navigation }) {
  const [text, setText] = useState("");

  const { saveImportedAddresses } = useRouteContext();
  const { addresses, stats } = useAddressParser(text);
  const validation = validateAddresses(addresses);
  const importValidation = validateImport(validation.valid);

  function handleClear() {
    setText("");
  }

  function handleGenerateRoute() {
    if (!importValidation.valid) {
      alert(importValidation.message);
      return;
    }

    saveImportedAddresses(validation.valid);
    navigation.navigate("Rotas");
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Importar Entregas</Text>

      <Text style={styles.subtitle}>
        Cole até {APP_CONFIG.MAX_ADDRESSES} endereços, um por linha.
      </Text>

      <AddressInput value={text} onChangeText={setText} />

      <View style={styles.infoRow}>
        <View style={styles.infoCard}>
          <Text style={styles.infoValue}>{validation.valid.length}</Text>
          <Text style={styles.infoTitle}>Válidos</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoValue}>{validation.invalid.length}</Text>
          <Text style={styles.infoTitle}>Inválidos</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoValue}>{addresses.length}</Text>
          <Text style={styles.infoTitle}>Total</Text>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Resumo da importação</Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Limite permitido</Text>
          <Text style={styles.summaryValue}>{APP_CONFIG.MAX_ADDRESSES}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Linhas coladas</Text>
          <Text style={styles.summaryValue}>{stats.totalLines}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Endereços únicos</Text>
          <Text style={styles.summaryValue}>{stats.uniqueAddresses}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Duplicados removidos</Text>
          <Text style={styles.summaryValue}>{stats.duplicateLines}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Linhas vazias</Text>
          <Text style={styles.summaryValue}>{stats.emptyLines}</Text>
        </View>

        {!importValidation.valid && validation.valid.length > 0 && (
          <Text style={styles.warningText}>{importValidation.message}</Text>
        )}
      </View>

      <PrimaryButton
        title="Gerar Melhor Rota"
        onPress={handleGenerateRoute}
        disabled={validation.valid.length === 0}
      />

      <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearText}>Limpar Endereços</Text>
      </TouchableOpacity>

      {validation.valid.length > 0 && (
        <AddressList addresses={validation.valid} />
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
    paddingBottom: 100,
    gap: 16,
  },

  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "900",
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 22,
  },

  infoRow: {
    flexDirection: "row",
    gap: 10,
  },

  infoCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    alignItems: "center",
  },

  infoValue: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: "900",
  },

  infoTitle: {
    color: COLORS.muted,
    marginTop: 6,
    fontSize: 13,
  },

  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 14,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  summaryLabel: {
    color: COLORS.muted,
    fontSize: 15,
  },

  summaryValue: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },

  warningText: {
    color: "#EF4444",
    marginTop: 10,
    fontSize: 14,
    fontWeight: "700",
  },

  clearButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },

  clearText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },
});