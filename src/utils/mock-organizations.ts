// src/mocks/mock-organizations.ts
export const MOCK_ORGANIZATIONS = {
  LMG: {
    id: "org_Jef4aKrpo3V4YyvS",
    name: "adherent",
    displayName: "ADHÉRENT",
    branding: {
      logo_url:
        "https://dev-authentification.mutuellegenerale.com/oidc/common/assets/logo_LMG_white.svg",
    },
  },
  CNP: {
    id: "org_sI1B0jXy6evUbAhq",
    name: "cnp",
    displayName: "CNP",
    branding: {
      logo_url:
        "https://dev-authentification.mutuellegenerale.com/oidc/common/assets/logo_CNP_universal_login.png",
    },
  },
} as const;

export type MockOrganizationKey = keyof typeof MOCK_ORGANIZATIONS;
