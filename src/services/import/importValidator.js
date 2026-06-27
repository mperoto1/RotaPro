import { APP_CONFIG } from "../../constants/appConfig";

export function validateImport(addresses) {
  if (!Array.isArray(addresses)) {
    return {
      valid: false,
      message: "Lista inválida.",
    };
  }

  if (addresses.length === 0) {
    return {
      valid: false,
      message: "Nenhum endereço informado.",
    };
  }

  if (addresses.length > APP_CONFIG.MAX_ADDRESSES) {
    return {
      valid: false,
      message: `O limite é de ${APP_CONFIG.MAX_ADDRESSES} endereços por rota.`,
    };
  }

  return {
    valid: true,
    message: "Importação válida.",
  };
}