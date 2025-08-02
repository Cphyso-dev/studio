// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "league-hub-cf3nk",
  appId: "1:59554373027:web:947f4fad70500a10ea4e16",
  storageBucket: "league-hub-cf3nk.firebasestorage.app",
  apiKey: "AIzaSyAdJCZUKuLz8RJ-DypyBNlYP0mAxAoEUTg",
  authDomain: "league-hub-cf3nk.firebaseapp.com",
  messagingSenderId: "59554373027",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
