import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useRouteData } from "../context/RouteContext";

export default function ColarEnderecosScreen({ navigation }) {
  const [texto, setTexto] = useState("");
  const { adicionarEnderecos } = useRouteData();

  const enderecos = texto
    .split("\n")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  function salvarEnderecos() {
    if (enderecos.length === 0) {
      Alert.alert("Atenção", "Cole pelo menos um endereço antes de salvar.");
      return;
    }

    if (enderecos.length > 100) {
      Alert.alert("Limite excedido", "O limite recomendado é de 100 endereços.");
      return;
    }

    adicionarEnderecos(enderecos);
    navigation.navigate("ListaEntregas");
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="clipboard-text-outline"
            size={34}
            color="#60A5FA"
          />

          <Text style={styles.title}>Colar endereços</Text>

          <Text style={styles.subtitle}>
            Cole uma lista com até 100 endereços, um por linha.
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder={
            "Exemplo:\nRua XV de Novembro, 123 - Barra Bonita SP\nAv. Pedro Ometto, 500 - Jaú SP"
          }
          placeholderTextColor="#64748B"
          value={texto}
          onChangeText={setTexto}
          multiline
          textAlignVertical="top"
        />

        <View style={styles.counterBox}>
          <Text style={styles.counterText}>
            {enderecos.length} endereço(s) inserido(s)
          </Text>

          <Text style={styles.limitText}>Limite recomendado: 100</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.85}
          onPress={salvarEnderecos}
        >
          <Text style={styles.buttonText}>Salvar Endereços</Text>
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
    lineHeight: 22,
    marginTop: 8,
  },

  input: {
    minHeight: 300,
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 18,
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 24,
    borderWidth: 1,
    borderColor: "#334155",
  },

  counterBox: {
    backgroundColor: "#172554",
    borderRadius: 16,
    padding: 16,
    marginTop: 18,
  },

  counterText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  limitText: {
    color: "#BFDBFE",
    fontSize: 13,
    marginTop: 4,
  },

  button: {
    backgroundColor: "#2563EB",
    height: 58,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});