// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";   // <-- add this
import { getFirestore } from "firebase/firestore"; // (optional, for DB if you’ll use it)

const firebaseConfig = {
  apiKey: "AIzaSyDut0dxjQCnCh-_AHEI0a28HupalMhErEQ",
  authDomain: "saas-app-96863.firebaseapp.com",
  projectId: "saas-app-96863",
  storageBucket: "saas-app-96863.firebasestorage.app",
  messagingSenderId: "600258196832",
  appId: "1:600258196832:web:253f5fdda6a1c188b99a05"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app); // only if you need Firestore

export default app;
