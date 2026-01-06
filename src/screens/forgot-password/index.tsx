import { useResetPasswordRequest } from "@auth0/auth0-acul-react";
import { useState } from "react";
import AuthLayout from "../../components/AuthLayout";
import { useOrganization } from "@auth0/auth0-acul-react/reset-password";

const ForgotPasswordScreen = () => {
  const { resetPassword } = useResetPasswordRequest();
  const [email, setEmail] = useState("");
  const organization = useOrganization();

  const organizationType =
    organization?.name === "adherent" ? "LMG" : "CNP";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    resetPassword({ username: email });
  };

  return (
    <AuthLayout title="Mot de passe oublié" organizationType={organizationType}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <p className="text-sm text-gray-600">
          Entrez votre adresse email et nous vous enverrons les instructions
          pour réinitialiser votre mot de passe.
        </p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <button
          type="submit"
          className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Envoyer
        </button>
      </form>
    </AuthLayout>
  );
};

export default ForgotPasswordScreen;
