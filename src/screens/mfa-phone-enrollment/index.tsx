import { useState, useEffect, useRef, useCallback } from "react";
import { APP_CONFIG } from "@/config/app-config";
import {continueEnrollment, useOrganization, useUntrustedData} from "@auth0/auth0-acul-react/mfa-phone-enrollment";
import AuthLayout from "@components/AuthLayout";
import {Input,PrimaryButton,TextLink,Radio,BackButton,SectionTitle} from "@components/ui";
import CountryCodeSelect from "@/components/ui/CountryCodeSelect";
import ModalDoubleAuth from "./modal-double-auth";
import ModalBesoinAide from "./modal-besoin-aide";
import { logger } from "@/utils/logger";
import { getMockCountryCodes } from "@/utils/mock-country-codes";
import { CountryCode } from "@/types";

const MfaPhoneEnrollmentScreen = () => {
  const organization = useOrganization();

  /**
   * États liés au numéro de téléphone et à son envoi
   */
  const [countryCode, setCountryCode] = useState("+33");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"sms" | "voice">("sms");
  const [phoneType, setPhoneType] = useState<string | null>(null);

  /**
   * États UI (modales, erreurs)
   */
  const [showMfaInfoModal, setShowMfaInfoModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  /**
   * États liés au contrôle QDD
   */
  const [qddInternationalPhone, setQddInternationalPhone] = useState<string | null>(null);
  const [isPhoneValid, setIsPhoneValid] = useState(false);

  /**
   * Données pays / indicatifs
   */
  const [countryCodes, setCountryCodes] = useState<CountryCode[]>([]);
  const [canSendSms, setCanSendSms] = useState(true);
  const [canSendVoice, setCanSendVoice] = useState(true);

  /**
   * Données Auth0 issues des authorizationParams
   * (utilisées uniquement dans le cadre du flow ACR)
   */
  const untrustedData = useUntrustedData();
  const authParams = untrustedData?.authorizationParams;
  const acrValue = authParams?.["ext-acr_value"];
  const extPhone = authParams?.["ext-new_phone_number"];
  const extCodeRegion = authParams?.["ext-code_region"];
  const extSessionToken = authParams?.["ext-session_token"];

  logger.info("Auth0 authorizationParams received", authParams);
  logger.info("Session Token", extSessionToken);

  /**
   * Indique si l’on est dans un flow ACR (changement de numéro
   * déclenché depuis l’Espace Personnel).
   * 
   * Dans ce contexte :
   * - le numéro et l’indicatif peuvent être pré-remplis
   * - certaines règles par défaut (ex: indicatif FR) ne s’appliquent pas
   */
  const isAcrFlow = typeof acrValue === "string" && acrValue.includes("multi-factor");

  const organizationType = organization?.name === "adherent" ? "LMG" : "CNP";
  const isLMG = organizationType === "LMG";
  const bodyFontClass = isLMG ? "font-manrope" : "font-rawline";

  /**
   * Chargement de la liste des indicatifs pays depuis l’API QDD.
   * Cette liste est utilisée pour :
   * - le select d’indicatif
   * - déterminer les méthodes d’envoi disponibles (SMS / appel)
   */
  useEffect(() => {
    const loadCountryCodes = async () => {
      const data = await getCountryCodeList();
      setCountryCodes(data?.indicatifsPays ?? []);
    };

    loadCountryCodes();
  }, []);


  /**
   * Pré-remplissage du numéro de téléphone dans le cadre
   * du flow ACR (changement de téléphone depuis l’espace personnel)
   */
  useEffect(() => {
    if (!isAcrFlow || !extPhone || !extCodeRegion || !countryCodes.length) return;

    logger.debug("ACR prefill start", { extPhone, extCodeRegion });

    const country = countryCodes.find(
      (c) => c.codeRegion === extCodeRegion
    );

    if (!country) return;

    setCountryCode(`+${country.indicatifPays}`);

    const normalizedPhone = extPhone.replace(
      new RegExp(`^\\+?${country.indicatifPays}`),
      ""
    );

    setPhoneNumber(normalizedPhone);

  }, [isAcrFlow, extPhone, extCodeRegion, countryCodes]);


  /**
   * Initialisation par défaut de l’indicatif (France)
   * hors flow ACR.
   */
  useEffect(() => {
    if (!countryCodes.length || isAcrFlow) return;

    const fr = countryCodes.find((c) => c.indicatifPays === 33);
    setCountryCode(fr ? `+${fr.indicatifPays}` : `+${countryCodes[0].indicatifPays}`);

  }, [countryCodes, isAcrFlow]);

  /**
   * Détermine les méthodes d’envoi disponibles (SMS / appel)
   * selon le pays sélectionné.
   *
   * Ce hook :
   * - active/désactive les options SMS / appel
   * - force un fallback automatique si une méthode n’est pas disponible
   */
  useEffect(() => {
    if (!countryCodes.length || !countryCode) return;

    const indicatif = countryCode.replace("+", "");

    const country = countryCodes.find( (c) => String(c.indicatifPays) === String(indicatif));

    if (!country) return;

    setCanSendSms(country.envoiSMS !== false);
    setCanSendVoice(country.appelVocal !== false);

    // si SMS non dispo → basculer sur voice
    if (country.envoiSMS === false && country.appelVocal === true) {
      setDeliveryMethod("voice");
    }

    // si voice non dispo → basculer sur sms
    if (country.appelVocal === false && country.envoiSMS === true) {
      setDeliveryMethod("sms");
    }

  }, [countryCode, countryCodes]);

  /**
   * Gestion du contrôle QDD (validation du numéro de téléphone).
   *
   * Objectifs :
   * - vérifier que le numéro est techniquement valide
   * - récupérer le format international normalisé (E.164)
   * - empêcher l’enrôlement tant que la validation n’est pas confirmée
   *
   * Le contrôle est déclenché avec un debounce afin
   * d’éviter des appels API excessifs pendant la saisie.
   */
  const qddTimeoutRef = useRef<number | null>(null);

  /**
   * Construit un numéro au format attendu par l’API QDD
   * - supprime les caractères non numériques
   * - supprime le 0 national si présent
   * - ajoute l’indicatif pays
   */
  const buildQddPhone = useCallback(() => {
    const sanitized = phoneNumber.replace(/\D/g, "");
    const national = sanitized.startsWith("0")
      ? sanitized.slice(1)
      : sanitized;

    return `${countryCode}${national}`;
  }, [phoneNumber, countryCode]);


  /**
   * Vérifie la validité du numéro via l’API QDD
   * - déclenchée avec debounce
   * - met à jour :
   *   - isPhoneValid
   *   - qddInternationalPhone
   *   - phoneError
   *   - Récupératoin du type de téléphone (mobile, fixe, ...)
   */
  const checkPhoneQdd = useCallback(async () => {

    try {
      const payload = {
        telephone: buildQddPhone(),
      };
      logger.debug("QDD → request payload", payload);

      const response = await fetch(
        `${APP_CONFIG.VITE_BACK_QDD_ENDPOINT}/telephones/controler`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "api-key": APP_CONFIG.VITE_BACK_QDD_API_KEY,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();
      logger.debug("QDD → response data", data);

      const isValid = data?.telephone?.estValide === true;
      const formatE164 = data?.telephone?.details?.formatE164;
      const type = data?.telephone?.details?.type;

      if (isValid && formatE164) {
        setIsPhoneValid(true);
        setQddInternationalPhone(formatE164.replace(/\s/g, ""));
        setPhoneType(type ?? null);
        setPhoneError("");
      } else {
        setIsPhoneValid(false);
        setQddInternationalPhone(null);
        setPhoneType(null);
        setPhoneError("Le numéro de téléphone saisi est erroné, veuillez réessayer.");
      }
    } catch (err) {
      logger.error("QDD → error", err);
    }
  }, [buildQddPhone]);


  /**
   * Déclenche la vérification QDD avec un debounce
   * afin d’éviter des appels API excessifs
   */
  useEffect(() => {
    if (!phoneNumber) return;

    if (qddTimeoutRef.current) {
      clearTimeout(qddTimeoutRef.current);
    }

    qddTimeoutRef.current = window.setTimeout(() => {
      checkPhoneQdd();
    }, 500);

    return () => {
      if (qddTimeoutRef.current) {
        clearTimeout(qddTimeoutRef.current);
      }
    };
  }, [phoneNumber, checkPhoneQdd]);

  /**
   * Désactive l’envoi par SMS si le numéro détecté par QDD
   * correspond à une ligne fixe (non mobile).
   */
  useEffect(() => {
    if (!phoneType) return;

    const isFixedLine =
      phoneType !== "MOBILE" && phoneType !== "UNKNOWN";

    if (isFixedLine) {
      setCanSendSms(false);

      // fallback automatique vers voice
      if (canSendVoice) {
        setDeliveryMethod("voice");
      }
    }
  }, [phoneType, canSendVoice]);
  
  /**
   * Soumission du formulaire d’enrôlement MFA :
   * - vérifie que le numéro est valide (QDD)
   * - adapte le format attendu par Auth0
   * - déclenche l’enrôlement MFA (SMS ou appel)
   */
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!phoneNumber.replace(/\D/g, "")) {
    setPhoneError("Veuillez saisir un numéro de téléphone.");
    return;
  }

  try {

    if (!isPhoneValid || !qddInternationalPhone) {
      setPhoneError("Le numéro de téléphone saisi est erroné, veuillez réessayer.");
      return;
    }

    const auth0Phone = qddInternationalPhone.replace(
      new RegExp(`^\\+?${countryCode.replace("+", "")}`),
      ""
    );
    console.log("countryCode", countryCode);
    console.log("Auth0 phone format", auth0Phone);
    console.log("deliveryMethod", deliveryMethod);
    logger.debug("Enrollment payload", { phone: auth0Phone, type: deliveryMethod });

    await continueEnrollment({
      phone: auth0Phone,
      type: deliveryMethod,
    });

  } catch (err: unknown) {
    logger.error("❌ Enrollment error:", err);

    if (err instanceof Error) {
      setPhoneError(err.message);
    } else {
      setPhoneError("Une erreur inconnue est survenue.");
    }
  }
};

  /**
   * Récupère la liste des indicatifs pays depuis l'API QDD.
   * En mode dev, utilise les données mockées.
   *
   * Cette fonction est appelée uniquement :
   * - au chargement de l'écran
   * - pour alimenter le select d'indicatif
   * - pour déterminer les méthodes d'envoi disponibles
   */
  async function getCountryCodeList() {
    // En dev, utiliser le mock
    if (import.meta.env.DEV) {
      logger.debug("Using mock country codes (dev mode)");
      return getMockCountryCodes();
    }

    let response;
    try {
        response = await fetch(`${APP_CONFIG.VITE_BACK_QDD_ENDPOINT}/telephones/indicatifs`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                // Authorization: `Bearer ${token}`,
                "api-key": APP_CONFIG.VITE_BACK_QDD_API_KEY,
                "Access-Control-Allow-Origin": "*",
                // correlationId: generateUUID(),
                // appRequestCode: "CustomMFA",
            },
        })
        const data = await response.json();
        return data;
    } catch (err) {
        logger.error("Get Country Code list", err);
    }
  }

  return (
    <AuthLayout title="Sécurisez votre compte" variant="wide" backButton={<BackButton organizationType={organizationType} />} organizationType={organizationType}>
      <form onSubmit={handleSubmit} className="flex flex-col">
        {/* Description */}
        <p className={`mb-6 ${bodyFontClass} font-light  text-[16px] leading-[24px]`}>
          La double authentification renforce la sécurité de votre compte. Merci
          de renseigner votre numéro de téléphone pour recevoir un code à 6
          chiffres. Si le numéro de téléphone renseigné ci-dessous est
          différent de celui précédemment enregistré, votre téléphone de contact
          sera mis à jour.
        </p>

        {/* Phone number input with country code */}
        <div className="mb-6">
          <div className="flex gap-2">
            <div className="w-20">
              <CountryCodeSelect
                value={countryCode}
                onChange={(value) => {
                  setCountryCode(value);
                  setIsPhoneValid(false);
                }}
                label="Indicatif"
                countryCodes={countryCodes}
              />
            </div>
            <div className="flex-1">
              <Input
                type="tel"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  setIsPhoneValid(false);
                  if (phoneError) setPhoneError("");
                }}
                placeholder="Votre numéro de téléphone"
                label="Numéro de téléphone"
                error={phoneError}
                required
              />
            </div>
          </div>
        </div>

        {/* Delivery method selection */}
        {isPhoneValid && (
          <div className="mb-6">
            <SectionTitle organizationType={organizationType}>
              Comment voulez-vous recevoir le code ?
            </SectionTitle>
            <div className="space-y-3">
              {canSendSms && (
              <Radio
                id="sms"
                name="deliveryMethod"
                value="sms"
                label="Recevoir un SMS"
                checked={deliveryMethod === "sms"}
                onChange={(e) => setDeliveryMethod(e.target.value as "sms")}
              />
              )}
              {canSendVoice && (
              <Radio
                id="voice"
                name="deliveryMethod"
                value="voice"
                label="Recevoir un appel téléphonique"
                checked={deliveryMethod === "voice"}
                onChange={(e) => setDeliveryMethod(e.target.value as "voice")}
              />
              )}
            </div>
          </div>
        )}

        {/* Submit button */}
        <div className="mb-5">
          <PrimaryButton type="submit" disabled={!isPhoneValid} organizationType={organizationType}>Recevoir le code</PrimaryButton>
        </div>

        {/* Help links */}
        <div className="text-center md:text-left space-y-2">
          <TextLink
            onClick={(e) => {
              e.preventDefault();
              setShowMfaInfoModal(true);
            }}
          >
            Qu'est-ce que la double authentification ?
          </TextLink>
        </div>

        <div className="text-center md:text-left space-y-2 mt-2">
          <TextLink
            onClick={(e) => {
              e.preventDefault();
              setShowHelpModal(true);
            }}
          >
            Besoin d'aide ?
          </TextLink>
        </div>
      </form>

      {/* MFA Info Modal */}
      <ModalDoubleAuth
        isOpen={showMfaInfoModal}
        onClose={() => setShowMfaInfoModal(false)}
        organizationType={organizationType}
      />

      {/* Help FAQ Modal */}
      <ModalBesoinAide
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        organizationType={organizationType}
      />
    </AuthLayout>
  );
};

export default MfaPhoneEnrollmentScreen;