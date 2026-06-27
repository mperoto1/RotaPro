let currentId = 1;

export function generateDeliveryId() {
  return String(currentId++);
}

export function resetDeliveryIds() {
  currentId = 1;
}