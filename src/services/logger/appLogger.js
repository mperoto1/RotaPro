export function logInfo(message, data = null) {
  console.log("[RotaPro INFO]", message, data || "");
}

export function logError(message, error = null) {
  console.log("[RotaPro ERROR]", message, error?.message || error || "");
}