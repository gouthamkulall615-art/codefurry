/**
 * Server-Side Firebase Admin Initialization
 * NOTE: Never expose these credentials in frontend/Vite files.
 */
import admin from "firebase-admin";

// Initialize Firebase Admin with environment variables
if (!admin.apps.length) {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    // If entire service account JSON string is provided in env
    try {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: process.env.FIREBASE_PROJECT_ID || "nivesh-67c2e",
      });
    } catch (e) {
      console.error("[FirebaseAdmin] Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY JSON:", e);
      admin.initializeApp({
        projectId: process.env.FIREBASE_PROJECT_ID || "nivesh-67c2e",
      });
    }
  } else if (process.env.FIREBASE_PRIVATE_KEY && process.env.FIREBASE_CLIENT_EMAIL) {
    // Individual env variables
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID || "nivesh-67c2e",
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      }),
    });
  } else {
    // Default Google Cloud Application Default Credentials (e.g. on GCP/Cloud Run)
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID || "nivesh-67c2e",
    });
  }
}

export const adminAuth = admin.auth();
export default admin;
