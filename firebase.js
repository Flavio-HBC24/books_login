// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDjdo7ZzD9rmv98xoShE0fW6dq56IQ0x0Q",
  authDomain: "login-1e9cd.firebaseapp.com",
  projectId: "login-1e9cd",
  storageBucket: "login-1e9cd.firebasestorage.app",
  messagingSenderId: "839546065315",
  appId: "1:839546065315:web:9e0a97cfda9b6dc5c94a16"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);