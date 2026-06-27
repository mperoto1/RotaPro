import { Linking } from "react-native";

export function buildGoogleMapsUrl(deliveries) {
  if (!deliveries || deliveries.length < 2) {
    return null;
  }

  const origin = deliveries[0];
  const destination = deliveries[deliveries.length - 1];

  const waypoints = deliveries
    .slice(1, deliveries.length - 1)
    .map((item) => `${item.latitude},${item.longitude}`)
    .join("|");

  return (
    "https://www.google.com/maps/dir/?api=1" +
    `&origin=${origin.latitude},${origin.longitude}` +
    `&destination=${destination.latitude},${destination.longitude}` +
    `&waypoints=${encodeURIComponent(waypoints)}` +
    "&travelmode=driving"
  );
}

export async function openGoogleMaps(deliveries) {
  const url = buildGoogleMapsUrl(deliveries);

  if (!url) {
    throw new Error("Rota inválida.");
  }

  await Linking.openURL(url);
}