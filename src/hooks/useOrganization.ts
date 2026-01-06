/**
 * Organization IDs from environment variables
 */
export const ORGANIZATION_IDS = {
  LMG: import.meta.env.VITE_ORGANIZATION_ID_LMG,
  CNP: import.meta.env.VITE_ORGANIZATION_ID_CNP,
} as const;

/**
 * Organization constants for type-safe comparisons
 * @example
 * if (organizationType === Organization.CNP) {
 *   // CNP specific code
 * }
 */
export const Organization = {
  LMG: "LMG",
  CNP: "CNP",
} as const;

export type OrganizationType =
  (typeof Organization)[keyof typeof Organization];

/**
 * Organization context with computed properties
 */
export interface OrganizationContext {
  /** Raw organization ID from Auth0 */
  organizationId: string;
  /** Organization type (LMG or CNP) */
  organizationType: OrganizationType;
  /** True if current organization is LMG */
  isLMG: boolean;
  /** True if current organization is CNP */
  isCNP: boolean;
}

/**
 * Determines organization type from organization ID
 */
function getOrganizationType(orgId: string | undefined): OrganizationType {
  if (orgId === ORGANIZATION_IDS.CNP) {
    return Organization.CNP;
  }
  return Organization.LMG;
}
interface WindowWithAuth0 extends Window {
  universal_login_context?: {
    organization?: {
      id?: string;
    };
  };
}

export function useOrganization(): OrganizationContext {
  // Access organization directly from global context instead of using screen-specific hooks
  const organizationId = (window as WindowWithAuth0).universal_login_context?.organization?.id ?? "";
  // const auth0Organization = useAuth0Organization();
  // const organizationId = auth0Organization?.id ?? "";

  const organizationType = getOrganizationType(organizationId);
  const isLMG = organizationType === Organization.LMG;
  const isCNP = organizationType === Organization.CNP;

  return {
    organizationId,
    organizationType,
    isLMG,
    isCNP,
  };
}