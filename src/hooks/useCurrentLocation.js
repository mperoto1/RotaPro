import { useEffect, useState } from "react";

export function useCurrentLocation() {
  const [location, setLocation] = useState({
    latitude: -22.4947,
    longitude: -48.5581,
  });

  const [loadingLocation, setLoadingLocation] = useState(false);
  const [locationError, setLocationError] = useState(null);

  useEffect(() => {
    // Localização fixa para desenvolvimento no computador
  }, []);

  return {
    location,
    loadingLocation,
    locationError,
  };
}