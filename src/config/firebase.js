import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/**
 * Firebase Web Client Configuration
 * Uses Vite environment variables with fallback to project defaults.
 * NOTE: Never expose backend service account credentials or private keys in the client.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBsxGSQq6T53wwc7U_5rcitVklyx_Gp5Oo",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "nivesh-67c2e.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "nivesh-67c2e",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "nivesh-67c2e.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "859758803740",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:859758803740:web:7b738f1e97a8e2c872d8d9",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-KVPQHBZYB5",
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
export const auth = getAuth(app);

// Initialize Firestore
export const db = getFirestore(app);

// Configure Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account",
});

export default app;
