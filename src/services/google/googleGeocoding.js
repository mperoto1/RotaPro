import { googleClient, getGoogleApiKey, handleGoogleError } from "./googleClient";

export async function geocodeAddressGoogle(address) {
  try {
    const response = await googleClient.get("/geocode/json", {
      params: {
        address,
        key: getGoogleApiKey(),
      },
    });

    if (response.data.status !== "OK") {
      throw new Error(`Endereço não encontrado: ${address}`);
    }

    const result = response.data.results[0];
    const location = result.geometry.location;

    return {
      latitude: location.lat,
      longitude: location.lng,
      formattedAddress: result.formatted_address,
      precision: result.geometry.location_type,
    };
  } catch (error) {
    handleGoogleError(error, "Erro ao geocodificar endereço.");
  }
}