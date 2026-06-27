import axios from "axios";
import { ENV } from "../config/env";

export async function geocodeAddress(address) {
  const response = await axios.get(
    "https://maps.googleapis.com/maps/api/geocode/json",
    {
      params: {
        address,
        key: ENV.GOOGLE_MAPS_API_KEY,
      },
    }
  );

  if (response.data.status !== "OK") {
    throw new Error(`Endereço não encontrado: ${address}`);
  }

  const location = response.data.results[0].geometry.location;

  return {
    address,
    latitude: location.lat,
    longitude: location.lng,
    formattedAddress: response.data.results[0].formatted_address,
  };
}

export async function geocodeManyAddresses(addresses) {
  const results = [];

  for (const address of addresses) {
    const result = await geocodeAddress(address);
    results.push(result);
  }

  return results;
}