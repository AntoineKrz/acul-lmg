import { useEffect } from "react";
import AuthLayout from "@components/AuthLayout";
import { useMfaLoginOptionsManager } from "./useMfaLoginOptionsManager";

const MfaLoginOptionsScreen = () => {
  const { ready, enrollPhone } = useMfaLoginOptionsManager();

  useEffect(() => {
    if (!ready) return;

    enrollPhone().catch((err) => {
      console.error("mfa-login-options enroll(phone) failed", err);
    });
  }, [ready, enrollPhone]);

  return (
    <AuthLayout title="Chargement…" variant="wide" organizationType="LMG">
      <p>Initialisation MFA…</p>
    </AuthLayout>
  );
};

export default MfaLoginOptionsScreen;
