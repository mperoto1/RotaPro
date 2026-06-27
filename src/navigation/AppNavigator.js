import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import ImportScreen from "../screens/ImportScreen";
import RoutesScreen from "../screens/RoutesScreen";
import HistoryScreen from "../screens/HistoryScreen";
import SettingsScreen from "../screens/SettingsScreen";
import OcrScreen from "../screens/OcrScreen";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#121A2B",
            borderTopColor: "#263247",
            height: 65,
          },
          tabBarActiveTintColor: "#22C55E",
          tabBarInactiveTintColor: "#94A3B8",
          tabBarIcon: ({ color, size }) => {
            let icon = "ellipse";

            if (route.name === "Início") icon = "home";
            if (route.name === "Importar") icon = "clipboard";
            if (route.name === "Rotas") icon = "map";
            if (route.name === "OCR") icon = "camera";
            if (route.name === "Histórico") icon = "time";
            if (route.name === "Config") icon = "settings";

            return <Ionicons name={icon} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Início" component={HomeScreen} />
        <Tab.Screen name="Importar" component={ImportScreen} />
        <Tab.Screen name="Rotas" component={RoutesScreen} />
        <Tab.Screen name="OCR" component={OcrScreen} />
        <Tab.Screen name="Histórico" component={HistoryScreen} />
        <Tab.Screen name="Config" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}