// Firebase — StadiumIQ AI
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAilftdgHzTxWEbgNyYBH9W_q09hWxXfUI",
  authDomain: "stadiumiq-ai-1fa47.firebaseapp.com",
  projectId: "stadiumiq-ai-1fa47",
  storageBucket: "stadiumiq-ai-1fa47.firebasestorage.app",
  messagingSenderId: "391923878086",
  appId: "1:391923878086:web:0b2477c7cde4d4d0d2afc7",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
export const firebaseReady = true;

// ---------- Auth helpers ----------

export async function signUp(email, password, displayName) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  // Save a starter profile document — never store the password itself, Firebase Auth handles that.
  await setDoc(doc(db, "users", cred.user.uid), {
    uid: cred.user.uid,
    displayName: displayName || email.split("@")[0],
    email,
    createdAt: Date.now(),
  });
  return cred.user;
}

export async function logIn(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logInWithGoogle() {
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  const userDoc = await getDoc(doc(db, "users", cred.user.uid));
  if (!userDoc.exists()) {
    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid,
      displayName: cred.user.displayName,
      email: cred.user.email,
      createdAt: Date.now(),
    });
  }
  return cred.user;
}

export async function logOut() {
  await signOut(auth);
}

export function watchAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email);
}

export async function changePassword(currentPassword, newPassword) {
  const user = auth.currentUser;
  if (!user) throw new Error("No signed-in user.");
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
  await updatePassword(user, newPassword);
}
