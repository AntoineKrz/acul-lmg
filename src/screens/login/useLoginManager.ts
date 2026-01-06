// useLoginManager.ts
import {
  useLogin,
  useScreen,
  useTransaction,
} from "@auth0/auth0-acul-react/login";

export const useLoginManager = () => {
  const login = useLogin();
  const screen = useScreen();
  useTransaction();

  const { links } = screen;

  const fetchEmailFromAdhesion = async (adhesionNumber: string): Promise<string> => {
    console.info("[CIAM] Fetch email from adhesion", {
      adhesionSuffix: adhesionNumber.slice(-2), // safe
    });

    const response = await fetch(
      // `${import.meta.env.VITE_CIAM_ENDPOINT}/utilisateurs/email?login=${encodeURIComponent(adhesionNumber)}`,
      `https://int-api.mutuellegenerale.com/APIMGT_TEST/services/securite/ciam/v1/utilisateurs/email?login=${encodeURIComponent(adhesionNumber)}`,
      {
        method: "GET",
        headers: {
          // "api-key": import.meta.env.VITE_CIAM_API_KEY,
          "api-key": "30c51460d8ad41149b65bcdb395e156c",
          "apprequestcode": "CustomMFA",
          // "correlationid": crypto.randomUUID(),
          "correlationid": "1233-33343-abdef",
        },
      }
    );

    console.info("[CIAM] Response status", response.status);

    if (!response.ok) {
      console.error("[CIAM] HTTP error", response.status);
      throw new Error("Erreur récupération email CIAM");
    }

    const data = await response.json();

    if (!data?.email) {
      console.error("[CIAM] Invalid response payload", data);
      throw new Error("Email CIAM invalide");
    }

    console.info("[CIAM] Email returned (masked)", {
      domain: data.email.split("@")[1],
    });

    return data.email.trim();
  };

  const handleLogin = async (username: string, password: string) => {
    const trimmedUsername = username.trim();

    console.info("[LOGIN] Attempt", {
      inputType: trimmedUsername.includes("@") ? "email" : "adhesion",
    });

    let loginEmail = trimmedUsername;

    if (!loginEmail.includes("@")) {
      console.info("[LOGIN] Adhesion detected, calling CIAM");

      loginEmail = await fetchEmailFromAdhesion(loginEmail);

      console.info("[LOGIN] CIAM email resolved");
    }

    console.info("[LOGIN] Calling Auth0 login");

    return login.login({
      username: loginEmail,
      password: password.trim(), // ❌ jamais loguer
    });
  };

  return {
    handleLogin,
    resetPasswordLink: links?.reset_password,
    signupLink: links?.signup,
  };
};
