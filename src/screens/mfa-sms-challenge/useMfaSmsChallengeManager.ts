import {useMfaSmsChallenge,useScreen,} from "@auth0/auth0-acul-react/mfa-sms-challenge";
import { useCurrentScreen } from "@auth0/auth0-acul-react";

import type {
  MfaSmsChallengeMembers,
  ScreenMembersOnMfaSmsChallenge,
} from "@auth0/auth0-acul-react/types";

export const useMfaSmsChallengeManager = () => {
  const mfaSmsChallenge: MfaSmsChallengeMembers = useMfaSmsChallenge();
  const screen: ScreenMembersOnMfaSmsChallenge = useScreen();
  const current = useCurrentScreen();

  const { data, texts, links } = screen;

  const handleContinue = async (code: string) => {
    await mfaSmsChallenge.continueMfaSmsChallenge({
      code: code.trim(),
    });
  };

  const handleResendCode = async () => {
    await mfaSmsChallenge.resendCode({});
  };

  const handleGetACall = async () => {
    await mfaSmsChallenge.getACall({});
  };

  const handleTryAnotherMethod = async () => {
    await mfaSmsChallenge.tryAnotherMethod({
      // action: "enroll",
      // factor: "phone",
    });
  };

  // Redirection vers /authorize pour changer de numéro de téléphone (ne fonctionne pas, redirectURI manquant)
  const handleChangePhoneViaAuthorize = () => {
    const clientId = current?.client?.id;
    const authParams = current?.untrustedData?.authorizationParams;

    const redirectUri = authParams?.redirect_uri;
    const scope = authParams?.scope || "openid profile email";

    if (!clientId || !redirectUri) {
      console.error("Missing authorize params", {
        clientId,
        redirectUri,
        authParams,
      });
      return;
    }

    const authorizeUrl =
      `https://${window.location.host}/authorize` +
      `?client_id=${encodeURIComponent(clientId)}` +
      `&response_type=code` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&scope=${encodeURIComponent(scope)}` +
      `&ext-flow=change-phone`;

    console.log("Redirecting to authorize:", authorizeUrl);
    window.location.assign(authorizeUrl);
  };

  return {
    // actions
    handleContinue,
    handleResendCode,
    handleGetACall,
    handleTryAnotherMethod,
    handleChangePhoneViaAuthorize,

    // context
    screen,
    data,
    texts,
    links,
    mfaSmsChallenge,
  };
};