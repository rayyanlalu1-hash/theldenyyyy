import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Try to load from environment variables first (standard for hosting like Vercel)
// These are defined in vite.config.ts and can be set in Vercel Dashboard
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || "",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.FIREBASE_APP_ID || "",
  firestoreDatabaseId: process.env.FIREBASE_DATABASE_ID || "(default)"
};

// Log a warning if the config is missing
if (!firebaseConfig.apiKey || firebaseConfig.apiKey === "undefined") {
  console.warn("Firebase configuration is missing. Authentication and database features will not work until you set up your environment variables or provide a config file.");
}

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
