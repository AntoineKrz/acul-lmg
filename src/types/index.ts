export type ScreenName =
  | "login"
  | "signup"
  | "forgot-password"
  | "reset-password";

export type Environment = "DEV" | "DEV2" | "INT" | "INT2" | "INT3" | "HOM" | "HOM2" | "HOM3" | "PROD";

export interface ScreenConfig {
  name: ScreenName;
  enabled: boolean;
}

export type CountryCode = {
  indicatifPays: number;
  pays: string;
  codeRegion?: string;
  envoiSMS?: boolean;
  appelVocal?: boolean;
  ordre?: number;
  masque?: string;
};
