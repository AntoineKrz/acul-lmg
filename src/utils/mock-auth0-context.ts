import { getScreenName } from "./screen";
import { MOCK_ORGANIZATIONS } from "./mock-organizations";

export const initMockAuth0Context = () => {
  if (import.meta.env.PROD) return;

  const orgKey =
    (import.meta.env.VITE_MOCK_ORGANIZATION as keyof typeof MOCK_ORGANIZATIONS) ||
    "LMG";

  const organization = MOCK_ORGANIZATIONS[orgKey];

  // @ts-expect-error - Mocking global context
  if (window.universal_login_context) return;

  const appScreenName = getScreenName();

  let sdkScreenName = appScreenName;
  let promptName = "login";

  switch (appScreenName) {
    case "mfa-phone-challenge":
      sdkScreenName = "mfa-phone-challenge";
      promptName = "mfa-sms-challenge";
      break;
    case "mfa-sms-challenge":
      sdkScreenName = "mfa-sms-challenge";
      promptName = "mfa-sms-challenge";
      break;
  }

  console.log(
    `Initializing Mock Auth0 Context for screen: ${sdkScreenName} (App screen: ${appScreenName})`
  );

  // @ts-expect-error - Mocking global context
  window.universal_login_context = {
    branding: {
      settings: {
        colors: {
          primary: "#0059d6",
          page_background: "#ffffff",
        },
      },
    },
    screen: {
      name: sdkScreenName,
      texts: {
        title: "Mock Title",
        description: "Mock Description",
      },
      data: {},
    },
    tenant: {
      name: "mock-tenant",
      friendly_name: "Mock Tenant",
      enabled_locales: ["fr", "en"],
    },
    prompt: {
      name: promptName,
      screen: {
        name: sdkScreenName,
      },
    },
    organization,
    client: {
      name: "mock-client",
      id: "mock-client-id",
    },
    transaction: {
      state: "mock-state-123",
      locale: "fr",
      errors: [],
      country_code: { code: "FR", prefix: "+33" },
      connection: {
        name: "Username-Password-Authentication",
        strategy: "auth0",
        options: {
          signup_enabled: true,
          forgot_password_enabled: true,
          username_required: true,
          attributes: {
            email: { identifier_active: true, signup_status: "required" },
            username: {
              identifier_active: true,
              signup_status: "optional",
              validation: {
                max_length: 50,
                min_length: 1,
                allowed_types: { email: false, phone_number: false },
              },
            },
          },
          authentication_methods: {
            password: {
              enabled: true,
              policy: "good",
              min_length: 8,
            },
            passkey: {
              enabled: false,
            },
          },
        },
      },
    },
    user: {
      email: "mock@example.com",
      username: "mockuser",
    },
    untrusted_data: {},
  };
};

initMockAuth0Context();
