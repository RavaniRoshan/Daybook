export interface FirebaseLikeError {
  code?: string;
  message?: string;
}

export function formatAuthError(error: unknown, hostname?: string): string {
  const err = (error ?? {}) as FirebaseLikeError;
  const code = typeof err.code === 'string' ? err.code : '';
  const message = typeof err.message === 'string' ? err.message : '';
  const host =
    hostname ??
    (typeof window !== 'undefined' && window.location?.hostname
      ? window.location.hostname
      : 'this domain');

  if (
    code === 'auth/unauthorized-domain' ||
    message.includes('unauthorized-domain') ||
    message.toLowerCase().includes('domain is unauthorized')
  ) {
    return `Google sign-in is blocked because "${host}" is not an authorized domain yet. Add "${host}" in Firebase Console → Authentication → Settings → Authorized domains, then try again.`;
  }

  if (code === 'auth/popup-blocked' || message.includes('popup-blocked')) {
    return 'Sign-in pop-up was blocked by your browser. Please allow pop-ups for this site and try again.';
  }

  if (
    code === 'auth/popup-closed-by-user' ||
    code === 'auth/cancelled-popup-request' ||
    message.includes('popup-closed-by-user')
  ) {
    return `Sign-in window closed before completing. If it closed immediately, verify "${host}" is listed under Firebase Console → Authentication → Settings → Authorized domains.`;
  }

  if (code === 'auth/operation-not-allowed') {
    return 'Google sign-in is not enabled for this Firebase project. Enable the Google provider in Firebase Console → Authentication → Sign-in method.';
  }

  if (code === 'auth/network-request-failed') {
    return 'Network error while connecting to Google sign-in. Check your internet connection and try again.';
  }

  if (code === 'auth/invalid-api-key' || code === 'auth/api-key-not-valid') {
    return 'Firebase configuration is invalid or missing. Verify firebase-applet-config.json is included in your deployment.';
  }

  if (code) {
    return `Sign-in could not complete (${code}). Please try again.`;
  }

  return 'Sign-in was cancelled or could not complete. Please try again.';
}
