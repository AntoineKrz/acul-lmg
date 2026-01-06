import { useState } from "react";
import { useErrors, useOrganization } from "@auth0/auth0-acul-react/login";
import { useLoginManager } from "./useLoginManager";
import AuthLayout from "@components/AuthLayout";
import {
  Input,
  PasswordInput,
  PrimaryButton,
  TextLink,
} from "@components/ui";
import ModalBesoinAide from "./modal-besoin-aide";
import ModalIdentifiantOublie from "./modal-identifiant-oublie";

const LoginScreen = () => {
  const organization = useOrganization();
  const { errors } = useErrors();
  const { handleLogin, resetPasswordLink, signupLink } = useLoginManager();

  /**
   * États du formulaire
   */
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Erreur Auth0
  const error = errors?.length > 0 ? errors[0].message : null;

  /**
   * États UI (modales)
   */
  const [showForgotIdModal, setShowForgotIdModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  /**
   * Données dérivées
   */
  const organizationType = organization?.name === "adherent" ? "LMG" : "CNP";

  /**
   * Soumission du formulaire de connexion
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.group("🔐 Login submit");
    console.log("Username at submit:", username);
    console.log("Password at submit:", password ? "***** (present)" : "(empty)");
    console.groupEnd();

    try {
      await handleLogin(username, password);
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <AuthLayout title="Connectez-vous à votre compte" organizationType={organizationType}>
      <form onSubmit={handleSubmit} className="flex flex-col py-6">
        {/* Champ Email/Numéro */}
        <div className="mb-6">
          <Input
            type="text"
            value={username}
            onChange={(e) => {
              const value = e.target.value;
              console.log("Username input change:", value);
              setUsername(value);
            }}
            placeholder="Adresse e-mail ou numéro d'adhésion"
            label="Adresse e-mail ou numéro d'adhésion"
            required
            full
            error={error || undefined}
          />
          <TextLink
            onClick={(e) => {
              e.preventDefault();
              setShowForgotIdModal(true);
            }}
            className="mt-2"
          >
            Identifiant oublié ?
          </TextLink>
        </div>

        {/* Champ Mot de passe */}
        <div className="mb-12">
          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mot de passe"
            required
            error={error || undefined}
          />
          <TextLink
            href={resetPasswordLink || undefined}
            className="mt-2"
          >
            Mot de passe oublié ?
          </TextLink>
        </div>

        {/* Bouton Se connecter */}
        <div className="flex justify-center">
          <PrimaryButton type="submit" organizationType={organizationType}>Se connecter</PrimaryButton>
        </div>

        {/* Liens d'aide */}
        <div className="mt-5 text-center">
          <TextLink
            organizationType={organizationType}
            onClick={(e) => {
              e.preventDefault();
              setShowHelpModal(true);
            }}
          >
            Besoin d'aide ?
          </TextLink>

          <div className="pt-6">
            <p className="text-base font-rawline">
              Vous n'avez pas encore de compte ?
            </p>
            <TextLink
              href={signupLink || undefined}
              className="mt-5"
            >
              Créer mon compte
            </TextLink>
          </div>
        </div>
      </form>

      {/* Help FAQ Modal */}
      <ModalBesoinAide
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        organizationType={organizationType}
      />

      {/* Modal Identifiant oublié */}
      <ModalIdentifiantOublie
        isOpen={showForgotIdModal}
        onClose={() => setShowForgotIdModal(false)}
        organizationType={organizationType}
      />
    </AuthLayout>
  );
};

export default LoginScreen;