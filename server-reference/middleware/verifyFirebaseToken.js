import { adminAuth } from "../config/firebaseAdmin.js";

/**
 * Express Middleware to verify Firebase ID tokens passed in the Authorization header.
 *
 * Header format expected:
 * Authorization: Bearer <Firebase_ID_Token>
 */
export async function verifyFirebaseToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Access denied. Missing or malformed Authorization Bearer token.",
    });
  }

  const idToken = authHeader.split("Bearer ")[1]?.trim();

  if (!idToken) {
    return res.status(401).json({
      success: false,
      message: "Access denied. Token is empty.",
    });
  }

  try {
    // Verify token with Firebase Admin
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // Attach verified user payload to req.user
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || "",
      name: decodedToken.name || "",
      picture: decodedToken.picture || null,
      emailVerified: decodedToken.email_verified || false,
      authTime: decodedToken.auth_time,
    };

    return next();
  } catch (error) {
    console.error("[AuthMiddleware] Token verification failed:", error.code || error.message);

    if (error.code === "auth/id-token-expired") {
      return res.status(401).json({
        success: false,
        code: "TOKEN_EXPIRED",
        message: "Your session has expired. Please sign in again.",
      });
    }

    return res.status(401).json({
      success: false,
      code: "INVALID_TOKEN",
      message: "Unauthorized. Invalid Firebase ID token.",
    });
  }
}
