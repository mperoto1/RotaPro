import { googleClient, getGoogleApiKey, handleGoogleError } from "./googleClient";

export async function getDirectionsGoogle({ origin, destination, waypoints = [] }) {
  try {
    const response = await googleClient.get("/directions/json", {
      params: {
        origin: `${origin.latitude},${origin.longitude}`,
        destination: `${destination.latitude},${destination.longitude}`,
        waypoints: waypoints
          .map((point) => `${point.latitude},${point.longitude}`)
          .join("|"),
        optimize: true,
        mode: "driving",
        key: getGoogleApiKey(),
      },
    });

    if (response.data.status !== "OK") {
      throw new Error("Não foi possível calcular a rota.");
    }

    return response.data.routes[0];
  } catch (error) {
    handleGoogleError(error, "Erro ao calcular rota no Google.");
  }
}