import { useEffect } from "react";
import { isValidScreen } from "../utils/screen";
import faviconLmg from "@/assets/favicon-lmg.ico";
import faviconCnp from "@/assets/favicon-cnp.ico";
import LoginScreen from "../screens/login";
import SignupScreen from "../screens/signup";
import ForgotPasswordScreen from "../screens/forgot-password";
import ResetPasswordScreen from "../screens/reset-password";
import MfaPhoneEnrollmentScreen from "../screens/mfa-phone-enrollment";
import MfaSmsChallengeScreen from "../screens/mfa-sms-challenge";
import MfaVoiceChallengeScreen from "../screens/mfa-voice-challenge";
import MfaBeginEnrollOptionsScreen from "../screens/mfa-begin-enroll-options";
import ErrorScreen from "../screens/error";
import MfaLoginOptionsScreen from "@/screens/mfa-login-options";

const screenTitles = {
  "login": "Connexion",
  "signup": "Inscription",
  "forgot-password": "Mot de passe oublié",
  "reset-password": "Réinitialiser le mot de passe",
  "mfa-phone-enrollment": "Enrôlement téléphone",
  "mfa-sms-challenge": "Vérification SMS",
  "mfa-voice-challenge": "Vérification vocale",
  "mfa-sms-enrollment-verify": "Vérification SMS",
  "mfa-voice-enrollment-verify": "Vérification vocale",
  "mfa-enroll-options": "Options d'enrôlement MFA",
  "mfa-login-options": "Options de connexion MFA",
  "error": "Erreur",
};

interface ScreenRouterProps {
  screenName: string;
}

const ScreenRouter = ({ screenName }: ScreenRouterProps) => {
  console.log("screenName:", screenName);

  useEffect(() => {
    // @ts-expect-error - Reading from global Auth0 context
    const isLMG = window.universal_login_context?.organization?.name === "adherent";
    const organizationName = isLMG ? "La Mutuelle Générale" : "CNP Assurances";
    const title = screenTitles[screenName as keyof typeof screenTitles] || screenName;
    document.title = `${title} | ${organizationName}`;

    // Change le favicon en fonction de l'organisation
    const faviconUrl = isLMG ? faviconLmg : faviconCnp;
    const existingFavicon = document.querySelector("link[rel='icon']");
    if (existingFavicon) {
      existingFavicon.remove();
    }
    const favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/x-icon";
    favicon.href = faviconUrl;
    document.head.appendChild(favicon);
  }, [screenName]);

  if (!isValidScreen(screenName)) {
    return <ErrorScreen message={`Screen "${screenName}" not found`} />;
  }

  switch (screenName) {
    case "login":
      return <LoginScreen />;
    case "signup":
      return <SignupScreen />;
    case "forgot-password":
      return <ForgotPasswordScreen />;
    case "reset-password":
      return <ResetPasswordScreen />;
    case "mfa-phone-enrollment":
      return <MfaPhoneEnrollmentScreen />;
    case "mfa-sms-challenge":
      return <MfaSmsChallengeScreen />;
    case "mfa-voice-challenge":
      return <MfaVoiceChallengeScreen />;
    case "mfa-sms-enrollment-verify":
      return <MfaSmsChallengeScreen />;
    case "mfa-voice-enrollment-verify":
      return <MfaVoiceChallengeScreen />;
    case "mfa-enroll-options":
      return <MfaBeginEnrollOptionsScreen />;
    case "mfa-login-options":
      return <MfaLoginOptionsScreen />;
    default:
      return <ErrorScreen message={`Screen "${screenName}" not implemented`} />;
  }
};

export default ScreenRouter;
