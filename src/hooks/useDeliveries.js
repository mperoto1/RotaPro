import { useMemo } from "react";
import { buildDeliveries } from "../services/route/routeBuilder";

export function useDeliveries(addresses) {
  return useMemo(() => {
    return buildDeliveries(addresses);
  }, [addresses]);
}