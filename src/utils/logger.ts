// src/utils/logger.ts
import { APP_CONFIG } from "@/config/app-config";

const isProd = APP_CONFIG.VITE_ENVIRONMENT === "PROD";
const logLevel = APP_CONFIG.VITE_LOG_LEVEL ?? "debug";

const canDebug = !isProd && logLevel === "debug";
const canInfo = !isProd && (logLevel === "debug" || logLevel === "info");

export const logger = {
  debug: (...args: unknown[]) => {
    if (canDebug) console.log("[DEBUG]", ...args);
  },

  info: (...args: unknown[]) => {
    if (canInfo) console.info("[INFO]", ...args);
  },

  warn: (...args: unknown[]) => {
    if (!isProd) console.warn("[WARN]", ...args);
  },

  error: (...args: unknown[]) => {
    console.error("[ERROR]", ...args);
  },
};
