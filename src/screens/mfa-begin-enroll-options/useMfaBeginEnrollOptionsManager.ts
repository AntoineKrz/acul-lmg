import { useRef } from "react";
import {
  enroll,
  useErrors,
  useMfaBeginEnrollOptions,
  useScreen,
} from "@auth0/auth0-acul-react/mfa-begin-enroll-options";
import type { MfaEnrollOptions } from "@auth0/auth0-acul-react/types";

export const useMfaBeginEnrollOptionsManager = () => {
  const mfa = useMfaBeginEnrollOptions();
  const screen = useScreen();
  const errors = useErrors();

  const hasEnrolledRef = useRef(false);

  const ready = Boolean(mfa && screen);

  const enrollPhone = async () => {
    if (!ready || hasEnrolledRef.current) return;

    hasEnrolledRef.current = true;

    const payload: MfaEnrollOptions = {
      action: "phone",
    };

    await enroll(payload);
  };

  return {
    ready,
    enrollPhone,
    mfa,
    errors,
  };
};