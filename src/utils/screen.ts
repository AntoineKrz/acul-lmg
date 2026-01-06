export const getScreenName = (): string => {
  const urlParams = new URLSearchParams(window.location.search);
  const screen = urlParams.get("screen");

  if (screen) {
    return screen;
  }

  const path = window.location.pathname;
  const screenMatch = path.match(/\/([^/]+)$/);

  if (screenMatch) {
    return screenMatch[1];
  }

  return "login";
};

export const isValidScreen = (screenName: string): boolean => {
  const validScreens = [
    "login",
    "signup",
    "forgot-password",
    "reset-password",
    "mfa-phone-enrollment",
    "mfa-sms-challenge",
    "mfa-voice-challenge",
    "mfa-sms-enrollment-verify",
    "mfa-voice-enrollment-verify",
    "mfa-phone-challenge",
    "mfa-enroll-options",
    "mfa-begin-enroll-options",
    "mfa-login-options",
  ];
  return validScreens.includes(screenName);
};
