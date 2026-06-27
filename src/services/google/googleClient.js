import axios from "axios";
import { ENV } from "../../config/env";
import { APP_CONFIG } from "../../constants/appConfig";
import { logError } from "../logger/appLogger";

export const googleClient = axios.create({
  baseURL: "https://maps.googleapis.com/maps/api",
  timeout: APP_CONFIG.REQUEST_TIMEOUT,
});

export function getGoogleApiKey() {
  return ENV.GOOGLE_MAPS_API_KEY;
}

export function handleGoogleError(error, fallbackMessage) {
  logError(fallbackMessage, error);

  if (error.response?.data?.error_message) {
    throw new Error(error.response.data.error_message);
  }

  if (error.message) {
    throw new Error(error.message);
  }

  throw new Error(fallbackMessage);
}