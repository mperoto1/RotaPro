import axios from "axios";
import polyline from "polyline";
import { ENV } from "../config/env";

export async function getRoute(origin, destination, waypoints = []) {
  const response = await axios.get(
    "https://maps.googleapis.com/maps/api/directions/json",
    {
      params: {
        origin: `${origin.latitude},${origin.longitude}`,
        destination: `${destination.latitude},${destination.longitude}`,
        waypoints: waypoints
          .map((point) => `${point.latitude},${point.longitude}`)
          .join("|"),
        optimize: true,
        mode: "driving",
        key: ENV.GOOGLE_MAPS_API_KEY,
      },
    }
  );

  if (response.data.status !== "OK") {
    throw new Error("Não foi possível gerar a rota.");
  }

  const route = response.data.routes[0];
  const points = polyline.decode(route.overview_polyline.points);

  return {
    coordinates: points.map(([latitude, longitude]) => ({
      latitude,
      longitude,
    })),
    distance: route.legs.reduce((total, leg) => total + leg.distance.value, 0),
    duration: route.legs.reduce((total, leg) => total + leg.duration.value, 0),
    waypointOrder: route.waypoint_order,
  };
}