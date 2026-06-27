import { STORAGE_KEYS } from "./storageKeys";
import { getItem, saveItem } from "./storageService";

export async function getRouteHistory() {
  const history = await getItem(STORAGE_KEYS.ROUTE_HISTORY);

  return history || [];
}

export async function saveRouteHistory(route) {
  const history = await getRouteHistory();

  history.unshift({
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...route,
  });

  await saveItem(STORAGE_KEYS.ROUTE_HISTORY, history);

  return history;
}

export async function deleteRouteHistory(routeId) {
  const history = await getRouteHistory();

  const updatedHistory = history.filter((route) => route.id !== routeId);

  await saveItem(STORAGE_KEYS.ROUTE_HISTORY, updatedHistory);

  return updatedHistory;
}