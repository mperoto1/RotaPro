export function optimizeRoute(deliveries) {
  if (!Array.isArray(deliveries)) {
    return [];
  }

  // Modo desenvolvimento:
  // Ordena pelas coordenadas para simular uma rota.
  return [...deliveries]
    .sort((a, b) => {
      if (a.latitude !== b.latitude) {
        return a.latitude - b.latitude;
      }

      return a.longitude - b.longitude;
    })
    .map((delivery, index) => ({
      ...delivery,
      order: index + 1,
    }));
}