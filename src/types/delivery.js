import { DELIVERY_STATUS } from "../constants/deliveryStatus";

export function createDelivery(address, order = 0) {
  return {
    id: "",
    order,
    address,
    latitude: null,
    longitude: null,
    distance: 0,
    duration: 0,
    status: DELIVERY_STATUS.PENDING,
  };
}