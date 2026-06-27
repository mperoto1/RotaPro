import { createDelivery } from "../../types/delivery";
import { generateDeliveryId } from "../../utils/idGenerator";

export function buildDeliveries(addresses) {
  return addresses.map((address, index) => {
    const delivery = createDelivery(address, index + 1);

    delivery.id = generateDeliveryId();

    return delivery;
  });
}