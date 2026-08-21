import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, googleProvider } from "../config/firebase";

/**
 * Maps Firebase Auth error codes to user-friendly messages.
 * Prevents exposing raw internal error stacks to users.
 */
export function mapAuthError(error) {
  if (!error) return "An unexpected error occurred. Please try again.";

  const code = error.code || "";
  switch (code) {
    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";
    case "auth/popup-blocked":
      return "Your browser blocked the sign-in popup. Please allow popups for this site and try again.";
    case "auth/cancelled-popup-request":
      return "Another sign-in request is already in progress.";
    case "auth/network-request-failed":
      return "Network connection error. Please check your internet connection and try again.";
    case "auth/account-exists-with-different-credential":
      return "An account already exists with the same email address using a different sign-in method.";
    case "auth/user-disabled":
      return "This account has been disabled. Please contact support.";
    case "auth/unauthorized-domain":
      return "This domain is not authorized for Google Sign-In. Please check your Firebase Console Authorized Domains.";
    case "auth/operation-not-allowed":
      return "Google Sign-In is not enabled in the Firebase Console. Please enable Google under Authentication > Sign-in method.";
    default:
      return error.message || "Failed to authenticate with Google. Please try again.";
  }
}

/**
 * Sign in using Google popup.
 * Returns the authenticated user object and their Firebase ID token.
 */
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      user: {
        uid: user.uid,
        displayName: user.displayName || "User",
        email: user.email || "",
        photoURL: user.photoURL || null,
      },
      rawUser: user,
      idToken,
    };
  } catch (error) {
    console.error("[FirebaseAuth] Google Sign-In error:", error);
    const friendlyMessage = mapAuthError(error);
    const customError = new Error(friendlyMessage);
    customError.code = error.code;
    customError.originalError = error;
    throw customError;
  }
}

/**
 * Sign out the current user from Firebase.
 */
export async function logOut() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("[FirebaseAuth] Sign-out error:", error);
    throw new Error(mapAuthError(error));
  }
}

/**
 * Get current Firebase ID token.
 * Useful for attaching to backend API requests.
 */
export async function getFirebaseIdToken(forceRefresh = false) {
  if (!auth.currentUser) return null;
  try {
    return await auth.currentUser.getIdToken(forceRefresh);
  } catch (error) {
    console.error("[FirebaseAuth] Error retrieving ID token:", error);
    return null;
  }
}

/**
 * Get current authenticated user synchronous snapshot.
 */
export function getCurrentUser() {
  return auth.currentUser;
}

/**
 * Listen for authentication state changes across the application.
 */
export function subscribeToAuthChanges(callback) {
  return onAuthStateChanged(auth, callback);
}
