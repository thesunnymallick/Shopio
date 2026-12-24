const MESSAGES = {
  "auth/invalid-credential": "Email or password is not correct.",
  "auth/invalid-login-credentials": "Email or password is not correct.",
  "auth/wrong-password": "Email or password is not correct.",
  "auth/user-not-found": "Email or password is not correct.",
  "auth/invalid-email": "This email address is not valid.",
  "auth/user-disabled": "This account is turned off. Please contact us.",
  "auth/too-many-requests": "Too many tries. Wait a few minutes and try again.",
  "auth/email-already-in-use":
    "This email already has an account. Log in instead.",
  "auth/weak-password": "Use at least 6 characters for the password.",
  "auth/network-request-failed":
    "No internet connection. Check it and try again.",
  "auth/popup-blocked":
    "Your browser blocked the Google window. Allow pop-ups and try again.",
};

// Clear message for a Firebase login error. Empty when the person just closed
// the Google window, because nothing went wrong.
export const authError = (error) => {
  if (
    error.code === "auth/popup-closed-by-user" ||
    error.code === "auth/cancelled-popup-request"
  ) {
    return "";
  }
  return MESSAGES[error.code] || "Something went wrong. Please try again.";
};
