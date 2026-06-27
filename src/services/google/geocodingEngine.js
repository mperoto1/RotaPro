import { Platform } from "react-native";

import { APP_CONFIG } from "../../constants/appConfig";
import { DELIVERY_STATUS } from "../../constants/deliveryStatus";
import { getMockCoordinate } from "./mockGeocoding";
import { geocodeAddressGoogle } from "./googleGeocoding";
import { logInfo, logError } from "../logger/appLogger";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function geocodeDeliveries(deliveries, onProgress = () => {}) {
  if (Platform.OS === "web" || APP_CONFIG.DEVELOPMENT_MODE) {
    return geocodeMock(deliveries, onProgress);
  }

  return geocodeGoogle(deliveries, onProgress);
}

async function geocodeMock(deliveries, onProgress) {
  const result = [];

  for (let i = 0; i < deliveries.length; i++) {
    await delay(250);

    const coordinate = getMockCoordinate(i);

    result.push({
      ...deliveries[i],
      latitude: coordinate.latitude,
      longitude: coordinate.longitude,
      formattedAddress: deliveries[i].address,
      precision: "MOCK",
      status: DELIVERY_STATUS.READY,
    });

    onProgress(i + 1, deliveries.length);
  }

  return result;
}

async function geocodeGoogle(deliveries, onProgress) {
  const result = [];

  for (let i = 0; i < deliveries.length; i++) {
    try {
      logInfo("Geocodificando endereço", deliveries[i].address);

      const geo = await geocodeAddressGoogle(deliveries[i].address);

      result.push({
        ...deliveries[i],
        latitude: geo.latitude,
        longitude: geo.longitude,
        formattedAddress: geo.formattedAddress,
        precision: geo.precision,
        status: DELIVERY_STATUS.READY,
      });
    } catch (error) {
      logError("Erro em endereço", error);

      result.push({
        ...deliveries[i],
        status: DELIVERY_STATUS.ERROR,
        errorMessage: error.message,
      });
    }

    onProgress(i + 1, deliveries.length);
  }

  return result;
}