import React, { createContext, useContext, useState } from "react";

const RouteContext = createContext(null);

export function RouteProvider({ children }) {
  const [importedAddresses, setImportedAddresses] = useState([]);
  const [optimizedRoute, setOptimizedRoute] = useState(null);
  const [geocodedDeliveries, setGeocodedDeliveries] = useState([]);

  function saveImportedAddresses(addresses) {
    setImportedAddresses(addresses);
    setGeocodedDeliveries([]);
    setOptimizedRoute(null);
  }

  function saveGeocodedDeliveries(deliveries) {
    setGeocodedDeliveries(deliveries);
  }

  function saveOptimizedRoute(route) {
    setOptimizedRoute(route);
  }

  function clearRouteData() {
    setImportedAddresses([]);
    setGeocodedDeliveries([]);
    setOptimizedRoute(null);
  }

  return (
    <RouteContext.Provider
      value={{
        importedAddresses,
        geocodedDeliveries,
        optimizedRoute,
        saveImportedAddresses,
        saveGeocodedDeliveries,
        saveOptimizedRoute,
        clearRouteData,
      }}
    >
      {children}
    </RouteContext.Provider>
  );
}

export function useRouteContext() {
  const context = useContext(RouteContext);

  if (!context) {
    throw new Error("useRouteContext deve ser usado dentro de RouteProvider");
  }

  return context;
}