import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCPvHBEEgH_z9ldPH-2fAoEuol-Xzm3RNA",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "steynest-auth-e3591.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "steynest-auth-e3591",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "steynest-auth-e3591.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "216940970412",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:216940970412:web:a1b8e3afb0f87726283a09",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-N50GT36WBK",
};

const requiredFirebaseConfig = [
  firebaseConfig.apiKey,
  firebaseConfig.authDomain,
  firebaseConfig.projectId,
  firebaseConfig.storageBucket,
  firebaseConfig.messagingSenderId,
  firebaseConfig.appId,
];

export const firebaseReady = requiredFirebaseConfig.every(Boolean);

let app = null;
let auth = null;
let db = null;

try {
  if (firebaseReady) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  }
} catch (err) {
  console.warn("Firebase initialization failed:", err.message);
}

export { auth, db };