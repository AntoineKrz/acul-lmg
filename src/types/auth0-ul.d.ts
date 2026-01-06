declare global {
  interface Window {
    auth0UL?: {
      mfa: {
        enroll: (params: { phone_number: string; method: "sms" | "voice" }) => Promise<unknown>;
        challenge: (params: { otp: string }) => Promise<unknown>;
        resend: () => Promise<unknown>;
      };
    };
  }
}

export {};