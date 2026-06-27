import React from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { RouteProvider } from "./src/context/RouteContext";
import { AppProvider } from "./src/context/AppContext";

export default function App() {
  return (
    <AppProvider>
      <RouteProvider>
        <AppNavigator />
      </RouteProvider>
    </AppProvider>
  );
}