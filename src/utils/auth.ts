const AUTH_TOKEN_KEY = "token";

export function hasAuthToken(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return Boolean(window.localStorage.getItem(AUTH_TOKEN_KEY));
}
