import { useEffect } from "react";
import AuthLayout from "@components/AuthLayout";
import { useMfaBeginEnrollOptionsManager } from "./useMfaBeginEnrollOptionsManager";

const MfaBeginEnrollOptionsScreen = () => {
  const { ready, enrollPhone } = useMfaBeginEnrollOptionsManager();

  useEffect(() => {
    if (!ready) return;

    enrollPhone().catch((err) => {
      console.error("enroll(phone) failed", err);
    });
  }, [ready, enrollPhone]);

  return (
    <AuthLayout title="Chargement…" variant="wide" organizationType="LMG">
      <p>Initialisation MFA…</p>
    </AuthLayout>
  );
};

export default MfaBeginEnrollOptionsScreen;