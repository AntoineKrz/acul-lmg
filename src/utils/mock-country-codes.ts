import { CountryCode } from "@/types";

interface CountryCodesResponse {
  codeRetour: number;
  messageRetour: string;
  total: number;
  indicatifsPays: CountryCode[];
}

export const mockCountryCodesResponse: CountryCodesResponse = {
  codeRetour: 0,
  messageRetour: "Indicatifs pays récupérés",
  total: 57,
  indicatifsPays: [
    { ordre: 1, indicatifPays: 33, codeRegion: "FR", pays: "France", masque: "+33 00 00 00 00 00", envoiSMS: true, appelVocal: true },
    { ordre: 2, indicatifPays: 262, codeRegion: "RE", pays: "La Réunion", envoiSMS: true, appelVocal: true },
    { ordre: 3, indicatifPays: 262, codeRegion: "YT", pays: "Mayotte", envoiSMS: true, appelVocal: true },
    { ordre: 4, indicatifPays: 590, codeRegion: "GP", pays: "Guadeloupe", envoiSMS: true, appelVocal: true },
    { ordre: 5, indicatifPays: 594, codeRegion: "GF", pays: "Guyane française", envoiSMS: true, appelVocal: true },
    { ordre: 6, indicatifPays: 596, codeRegion: "MQ", pays: "Martinique", envoiSMS: true, appelVocal: true },
    { ordre: 7, indicatifPays: 687, codeRegion: "NC", pays: "Nouvelle-Calédonie", envoiSMS: false, appelVocal: true },
    { ordre: 8, indicatifPays: 689, codeRegion: "PF", pays: "Polynésie française", envoiSMS: true, appelVocal: true },
    { ordre: 9, indicatifPays: 508, codeRegion: "PM", pays: "Saint-Pierre-et-Miquelon", envoiSMS: true, appelVocal: true },
    { ordre: 10, indicatifPays: 27, codeRegion: "ZA", pays: "Afrique du Sud", envoiSMS: true, appelVocal: true },
    { ordre: 11, indicatifPays: 49, codeRegion: "DE", pays: "Allemagne", envoiSMS: true, appelVocal: true },
    { ordre: 12, indicatifPays: 376, codeRegion: "AD", pays: "Andorre", envoiSMS: true, appelVocal: true },
    { ordre: 13, indicatifPays: 61, codeRegion: "AU", pays: "Australie", envoiSMS: false, appelVocal: true },
    { ordre: 14, indicatifPays: 43, codeRegion: "AT", pays: "Autriche", envoiSMS: true, appelVocal: true },
    { ordre: 15, indicatifPays: 32, codeRegion: "BE", pays: "Belgique", envoiSMS: true, appelVocal: true },
    { ordre: 16, indicatifPays: 387, codeRegion: "BA", pays: "Bosnie-Herzégovine", envoiSMS: true, appelVocal: true },
    { ordre: 17, indicatifPays: 55, codeRegion: "BR", pays: "Brésil", envoiSMS: true, appelVocal: true },
    { ordre: 18, indicatifPays: 226, codeRegion: "BF", pays: "Burkina Faso", envoiSMS: true, appelVocal: true },
    { ordre: 19, indicatifPays: 855, codeRegion: "KH", pays: "Cambodge", envoiSMS: true, appelVocal: true },
    { ordre: 20, indicatifPays: 1, codeRegion: "CA", pays: "Canada", envoiSMS: false, appelVocal: true },
    { ordre: 21, indicatifPays: 357, codeRegion: "CY", pays: "Chypre", envoiSMS: true, appelVocal: true },
    { ordre: 22, indicatifPays: 57, codeRegion: "CO", pays: "Colombie", envoiSMS: true, appelVocal: true },
    { ordre: 23, indicatifPays: 253, codeRegion: "DJ", pays: "Djibouti", envoiSMS: false, appelVocal: true },
    { ordre: 24, indicatifPays: 34, codeRegion: "ES", pays: "Espagne", envoiSMS: true, appelVocal: true },
    { ordre: 25, indicatifPays: 1, codeRegion: "US", pays: "États-Unis d'Amérique", envoiSMS: false, appelVocal: true },
    { ordre: 26, indicatifPays: 358, codeRegion: "FI", pays: "Finlande", envoiSMS: true, appelVocal: true },
    { ordre: 27, indicatifPays: 30, codeRegion: "GR", pays: "Grèce", envoiSMS: true, appelVocal: true },
    { ordre: 28, indicatifPays: 353, codeRegion: "IE", pays: "Irlande", envoiSMS: true, appelVocal: true },
    { ordre: 29, indicatifPays: 972, codeRegion: "IL", pays: "Israël", envoiSMS: false, appelVocal: true },
    { ordre: 30, indicatifPays: 39, codeRegion: "IT", pays: "Italie", envoiSMS: false, appelVocal: true },
    { ordre: 31, indicatifPays: 81, codeRegion: "JP", pays: "Japon", envoiSMS: false, appelVocal: true },
    { ordre: 32, indicatifPays: 961, codeRegion: "LB", pays: "Liban", envoiSMS: false, appelVocal: true },
    { ordre: 33, indicatifPays: 352, codeRegion: "LU", pays: "Luxembourg", envoiSMS: true, appelVocal: true },
    { ordre: 34, indicatifPays: 261, codeRegion: "MG", pays: "Madagascar", envoiSMS: false, appelVocal: true },
    { ordre: 35, indicatifPays: 60, codeRegion: "MY", pays: "Malaisie", envoiSMS: false, appelVocal: true },
    { ordre: 36, indicatifPays: 212, codeRegion: "MA", pays: "Maroc", envoiSMS: true, appelVocal: true },
    { ordre: 37, indicatifPays: 230, codeRegion: "MU", pays: "Maurice", envoiSMS: false, appelVocal: true },
    { ordre: 38, indicatifPays: 52, codeRegion: "MX", pays: "Mexique", envoiSMS: true, appelVocal: true },
    { ordre: 39, indicatifPays: 377, codeRegion: "MC", pays: "Monaco", envoiSMS: false, appelVocal: true },
    { ordre: 40, indicatifPays: 31, codeRegion: "NL", pays: "Pays-Bas", envoiSMS: true, appelVocal: true },
    { ordre: 41, indicatifPays: 51, codeRegion: "PE", pays: "Pérou", envoiSMS: true, appelVocal: true },
    { ordre: 42, indicatifPays: 63, codeRegion: "PH", pays: "Philippines", envoiSMS: false, appelVocal: true },
    { ordre: 43, indicatifPays: 48, codeRegion: "PL", pays: "Pologne", envoiSMS: true, appelVocal: true },
    { ordre: 44, indicatifPays: 351, codeRegion: "PT", pays: "Portugal", envoiSMS: true, appelVocal: true },
    { ordre: 45, indicatifPays: 1767, codeRegion: "DM", pays: "République dominicaine", envoiSMS: true, appelVocal: true },
    { ordre: 46, indicatifPays: 420, codeRegion: "CZ", pays: "République tchèque", envoiSMS: true, appelVocal: true },
    { ordre: 47, indicatifPays: 40, codeRegion: "RO", pays: "Roumanie", envoiSMS: true, appelVocal: true },
    { ordre: 48, indicatifPays: 44, codeRegion: "GB", pays: "Royaume-Uni", envoiSMS: true, appelVocal: true },
    { ordre: 49, indicatifPays: 1721, codeRegion: "SX", pays: "Saint-Martin", envoiSMS: true, appelVocal: true },
    { ordre: 50, indicatifPays: 221, codeRegion: "SN", pays: "Sénégal", envoiSMS: false, appelVocal: true },
    { ordre: 51, indicatifPays: 386, codeRegion: "SI", pays: "Slovénie", envoiSMS: true, appelVocal: true },
    { ordre: 52, indicatifPays: 46, codeRegion: "SE", pays: "Suède", envoiSMS: true, appelVocal: true },
    { ordre: 53, indicatifPays: 41, codeRegion: "CH", pays: "Suisse", envoiSMS: true, appelVocal: true },
    { ordre: 54, indicatifPays: 66, codeRegion: "TH", pays: "Thaïlande", envoiSMS: false, appelVocal: true },
    { ordre: 55, indicatifPays: 228, codeRegion: "TG", pays: "Togo", envoiSMS: true, appelVocal: true },
    { ordre: 56, indicatifPays: 216, codeRegion: "TN", pays: "Tunisie", envoiSMS: true, appelVocal: true },
    { ordre: 57, indicatifPays: 90, codeRegion: "TR", pays: "Turquie", envoiSMS: false, appelVocal: true },
  ],
};

/**
 * Retourne les données mock des indicatifs pays.
 * Simule un délai réseau pour un comportement plus réaliste.
 */
export async function getMockCountryCodes(): Promise<CountryCodesResponse> {
  // Simule un délai réseau de 200ms
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockCountryCodesResponse;
}
