import {useMfaVoiceChallenge,useScreen,useTransaction,} from "@auth0/auth0-acul-react/mfa-voice-challenge";

import type {MfaVoiceChallengeMembers,ScreenMembersOnMfaVoiceChallenge,} from "@auth0/auth0-acul-react/types";

export const useMfaVoiceChallengeManager = () => {
  const mfaVoiceChallenge: MfaVoiceChallengeMembers = useMfaVoiceChallenge();
  const screen: ScreenMembersOnMfaVoiceChallenge = useScreen();
  const transaction = useTransaction();

  const { data, texts, links } = screen;

  const handleContinue = async (code: string) => {
    await mfaVoiceChallenge.continue({
      code: code.trim(),
    });
  };

  const handleResendCode = async () => {
    await mfaVoiceChallenge.resendCode({});
  };

  const handleSwitchToSms = async () => {
    await mfaVoiceChallenge.switchToSms({});
  };

  const handleTryAnotherMethod = async () => {
    await mfaVoiceChallenge.tryAnotherMethod({
    });
  };

  return {
    // actions
    handleContinue,
    handleResendCode,
    handleSwitchToSms,
    handleTryAnotherMethod,

    // context
    screen,
    transaction,
    data,
    texts,
    links,
    mfaVoiceChallenge,
  };
};
