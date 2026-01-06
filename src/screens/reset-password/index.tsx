import { useResetPassword } from "@auth0/auth0-acul-react";
import { useState } from "react";
import AuthLayout from "../../components/AuthLayout";
import { useOrganization } from "@auth0/auth0-acul-react/reset-password";

const ResetPasswordScreen = () => {
  const { resetPassword } = useResetPassword();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const organization = useOrganization();

  const organizationType =
    organization?.name === "adherent" ? "LMG" : "CNP";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }
    resetPassword({
      "password-reset": password,
      "re-enter-password": confirmPassword,
    });
  };

  return (
    <AuthLayout title="Réinitialisation du mot de passe" organizationType={organizationType}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Nouveau mot de passe"
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirmer le mot de passe"
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <button
          type="submit"
          className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Changer le mot de passe
        </button>
      </form>
    </AuthLayout>
  );
};

export default ResetPasswordScreen;
