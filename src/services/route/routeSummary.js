export function buildRouteSummary(deliveries) {
  const totalStops = deliveries.length;

  // Valores simulados por enquanto
  const distanceKm = Number((totalStops * 2.8).toFixed(1));
  const durationMinutes = totalStops * 4;

  return {
    totalStops,
    distanceKm,
    durationMinutes,
  };
}