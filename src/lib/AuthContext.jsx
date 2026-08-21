import { createContext, useContext, useState, useEffect } from "react";
import {
  signInWithGoogle as authServiceSignInWithGoogle,
  logOut as authServiceLogOut,
  subscribeToAuthChanges,
  getFirebaseIdToken,
} from "../services/firebaseAuth";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    // Listen for auth state changes on mount
    const unsubscribe = subscribeToAuthChanges(async (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "Investor",
          email: firebaseUser.email || "",
          photoURL: firebaseUser.photoURL || null,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  /**
   * Handle Google Login
   */
  const loginWithGoogle = async () => {
    setAuthError(null);
    try {
      const result = await authServiceSignInWithGoogle();
      setUser(result.user);
      return result;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  /**
   * Handle Logout
   */
  const logout = async () => {
    setAuthError(null);
    try {
      await authServiceLogOut();
      setUser(null);
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  /**
   * Retrieve current verified ID token for API calls
   */
  const getIdToken = async (forceRefresh = false) => {
    return await getFirebaseIdToken(forceRefresh);
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    authError,
    setAuthError,
    loginWithGoogle,
    logout,
    getIdToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return context;
}
