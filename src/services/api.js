import { getFirebaseIdToken } from "./firebaseAuth";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

/**
 * Custom authenticated fetch wrapper.
 * Automatically injects the verified Firebase ID Token into Authorization: Bearer <token>
 *
 * @param {string} endpoint - API endpoint (relative or absolute)
 * @param {RequestInit} options - fetch options
 * @returns {Promise<Response>}
 */
export async function apiFetch(endpoint, options = {}) {
  const token = await getFirebaseIdToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const url = endpoint.startsWith("http")
    ? endpoint
    : `${API_BASE_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Automatically handle 401 Unauthorized if needed
  if (response.status === 401) {
    console.warn("[API] 401 Unauthorized response from backend. Token may be expired.");
  }

  return response;
}

/**
 * Convenience helper for JSON requests
 */
export async function apiRequest(endpoint, method = "GET", body = null) {
  const options = {
    method,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await apiFetch(endpoint, options);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }

  return data;
}
