import { useState, useMemo } from "react";
import AuthLayout from "@components/AuthLayout";
import { useErrors, useOrganization } from "@auth0/auth0-acul-react/mfa-sms-challenge";
import { useMfaSmsChallengeManager } from "./useMfaSmsChallengeManager";
import { Input, PrimaryButton,TextLink, BackButton, SectionTitle} from "@components/ui";
import ModalBesoinAide from "./modal-besoin-aide";

const MfaSmsChallengeScreen = () => {
  
  /**
   * États liés à la saisie du code et à l’UI
   */
  const [code, setCode] = useState("");
  const [showHelpModal, setShowHelpModal] = useState(false);

  /**
   * Placeholder pour un futur état de succès
   * (actuellement toujours false, mais conservé
   * pour évolution ultérieure du flow)
   */
  const [isSuccess] = useState(false);

  const organization = useOrganization();

  /**
   * Gestion des erreurs remontées par Auth0
   */
  const { errors, hasError } = useErrors();

  /**
   * Manager ACUL encapsulant les actions MFA
   */
  const {handleContinue,handleResendCode,handleGetACall,data} = useMfaSmsChallengeManager();

  /**
   * Récupération du type d’organisation pour ajuster le branding
   */
  const organizationType = organization?.name === "adherent" ? "LMG" : "CNP";
  const isLMG = organizationType === "LMG";
  const bodyFontClass = isLMG ? "font-manrope" : "font-rawline";

  /**
   * Récupère le nom de screen dans l'url pour savoir si c'est un enrolement ou challenge
   */

  const isEnrollmentVerify = window.location.pathname.includes("enrollment");

  /**
   * Soumission du code MFA
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleContinue(code);
  };

  /**
   * Actions secondaires
   */
  const onResendCode = async (e: React.MouseEvent) => {
    e.preventDefault();
    await handleResendCode();
  };

  const onResendVoice = async (e: React.MouseEvent) => {
    e.preventDefault();
    await handleGetACall();
  };

  const onChangePhone = async (e: React.MouseEvent) => {
    e.preventDefault();

    // Comportement identique au bouton "Retour"
    window.history.back();

    // Ancienne implémentation ACUL (cassée : screen mfa-enroll-options inexistant)
    // handleTryAnotherMethod();
  };

  /**
   * Masquage du numéro de téléphone affiché à l’écran
   *
   * - basé sur le numéro E.164 fourni par Auth0
   * - affiche l’indicatif
   * - masque la partie centrale
   *
   * Exemple :
   * +33612349301 → +33 6 ** ** 01
   */
  const maskedPhoneNumber = useMemo(() => {
    const phone = data?.phoneNumber;
    if (!phone) return null;

    // phone attendu en E.164, ex: +33612349301
    const digits = phone.replace(/\D/g, "");
    const match = digits.match(/^(\d{1,3})(\d+)$/);
    if (!match) return null;

    const countryCode = `+${match[1]}`; // +33
    const mainNumber = match[2];        // 612349301

    const len = mainNumber.length;
    let masked = "";

    if (len >= 4) {
      masked =
        mainNumber.substring(0, 1) +
        " ** ** " +
        mainNumber.substring(len - 2);
    } else if (len === 3) {
      masked = mainNumber.substring(0, 1) + " * " + mainNumber.substring(2);
    } else if (len === 2) {
      masked = mainNumber.substring(0, 1) + " *";
    } else if (len === 1) {
      masked = "*";
    }

    return `${countryCode} ${masked}`;
  }, [data]);

  return (
    <AuthLayout title="Saisissez le code reçu" variant="wide" backButton={<BackButton organizationType={organizationType} />} organizationType={organizationType}>
      <form onSubmit={handleSubmit} className="flex flex-col">

        {/* Description */}
        <div className={`mb-6 ${bodyFontClass} font-light text-[16px] leading-[24px]`}>
          <p>
            Un code de vérification à 6 chiffres vous a été envoyé par SMS au{" "}
            {isEnrollmentVerify ? maskedPhoneNumber ?? "votre numéro de téléphone" : data?.phoneNumber ?? "votre numéro de téléphone"}.
          </p>
          <p>Ce code à usage unique sera valable 5 minutes.</p>
        </div>

        {/* Code input / succès */}
        <div className="mb-6">
          <Input
            type="text"
            value={code}
            disabled={isSuccess}
            placeholder="Votre code à 6 chiffres"
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            label="Code à 6 chiffres"
            maxLength={6}
            pattern="[0-9]{6}"
            required={!isSuccess}
            className={isSuccess ? "bg-gray-100" : ""}
          />

          {/* Erreurs Auth0 uniquement si pas en succès */}
          {hasError && !isSuccess &&
            errors.byType("auth0").map((err) => (
              <p key={err.id} className="text-red-500 mt-2">
                {err.message}
              </p>
            ))}

          {/* Message succès */}
          {isSuccess && (
            <p
              className="
                mt-2
                text-green-600
                font-manrope
                text-[16px]
                leading-[24px]
              "
            >
              Vérification réussie
            </p>
          )}
        </div>

        {/* Bouton Valider uniquement si pas encore validé */}
        {!isSuccess && (
          <div className="mb-5">
            {/* Desktop: boutons côte à côte */}
            <div className="hidden md:flex md:items-center md:gap-4">
              <PrimaryButton type="submit" disabled={code.length !== 6} organizationType={organizationType}>
                Valider
              </PrimaryButton>
              {isEnrollmentVerify && (
                <TextLink onClick={() => window.history.go(-2)}>
                  Annuler
                </TextLink>
              )}
            </div>
            {/* Mobile: boutons empilés */}
            <div className="flex flex-col md:hidden">
              <PrimaryButton type="submit" disabled={code.length !== 6} organizationType={organizationType}>
                Valider
              </PrimaryButton>
              {isEnrollmentVerify && (
                <div className="mt-3 text-center">
                  <TextLink onClick={() => window.history.go(-2)}>
                    Annuler
                  </TextLink>
                </div>
              )}
            </div>
          </div>
        )}

        <SectionTitle organizationType={organizationType}>Vous n'avez pas reçu le code ?</SectionTitle>

        <div className="space-y-2">
          <TextLink onClick={onResendCode}>
            Recevoir un nouveau code
          </TextLink>
        </div>

        <div className="space-y-2 mt-2">
          <TextLink onClick={onResendVoice}>
            Recevoir le code par appel téléphonique
          </TextLink>
        </div>

        {isEnrollmentVerify && (
          <div className="space-y-2 mt-2">
            <TextLink onClick={onChangePhone}>
              Modifier le numéro
            </TextLink>
          </div>
        )}

        <div className="space-y-2 mt-2">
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

      {/* Help FAQ Modal */}
      <ModalBesoinAide
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        organizationType={organizationType}
      />
    </AuthLayout>
  );
};

export default MfaSmsChallengeScreen;

