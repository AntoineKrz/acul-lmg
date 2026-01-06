import {
  enroll,
  returnToPrevious,
  useErrors,
  useMfaLoginOptions,
  useScreen,
} from "@auth0/auth0-acul-react/mfa-login-options";

import type {
  LoginEnrollOptions,
  ScreenMembersOnMfaLoginOptions,
} from "@auth0/auth0-acul-react/types";

export const useMfaLoginOptionsManager = () => {
  const { texts } = useScreen();
  const mfaLoginOptions = useMfaLoginOptions();
  const errors = useErrors();

  const ready = Boolean(mfaLoginOptions);

  const enrollPhone = async () => {
    if (!mfaLoginOptions) return;

    const payload: LoginEnrollOptions = {
      action: "phone",
    };

    await enroll(payload);
  };

  const returnBack = async () => {
    await returnToPrevious({});
  };

  return {
    ready,
    enrollPhone,
    returnBack,
    mfaLoginOptions,
    enrolledFactors: mfaLoginOptions?.user?.enrolledFactors || [],
    texts: (texts || {}) as ScreenMembersOnMfaLoginOptions["texts"],
    errors,
  };
};
