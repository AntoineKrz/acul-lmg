// src/config/app-config.ts
import logoLMG from "../assets/logo_LMG_white.svg";
import logoCNP from "../assets/logo_CNP_universal_login.png";

export const APP_CONFIG = {
  VITE_AUTH0_DOMAIN: import.meta.env.VITE_AUTH0_DOMAIN,
  VITE_CUSTOM_DOMAIN: import.meta.env.VITE_CUSTOM_DOMAIN,
  VITE_COMMON_ASSETS_BLOB_NAME: import.meta.env.VITE_COMMON_ASSETS_BLOB_NAME,
  VITE_ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT,
  VITE_BACK_QDD_ENDPOINT: import.meta.env.VITE_BACK_QDD_ENDPOINT,
  VITE_BACK_QDD_API_KEY: import.meta.env.VITE_BACK_QDD_API_KEY,
  VITE_LOG_LEVEL: import.meta.env.VITE_LOG_LEVEL,

} as const;

const isLocalDev = import.meta.env.DEV;

const localAssets: Record<string, string> = {
  "logo_LMG_white.svg": logoLMG,
  "logo_CNP_universal_login.png": logoCNP,
};

export const getCommonAssetUrl = (fileName: string) => {
  if (isLocalDev && localAssets[fileName]) {
    return localAssets[fileName];
  }
  return `https://${APP_CONFIG.VITE_CUSTOM_DOMAIN}/oidc/${APP_CONFIG.VITE_COMMON_ASSETS_BLOB_NAME}/${fileName}`;
};