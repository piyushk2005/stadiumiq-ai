// Real Firebase-backed auth hook (replaces the earlier localStorage demo stub).
import { watchAuthState, logOut as fbLogOut } from "../services/firebase.js";

export function useAuth(callback) {
  return watchAuthState(callback); // returns an unsubscribe function
}

export async function signOutUser() {
  await fbLogOut();
}

// Call this at the top of any page that requires sign-in
// (dashboard.html, chat.html, admin.html, etc.)
export function requireAuth(redirectTo = "login.html") {
  return new Promise((resolve) => {
    const unsubscribe = watchAuthState((user) => {
      unsubscribe();
      if (!user) {
        window.location.href = redirectTo;
      } else {
        resolve(user);
      }
    });
  });
}
