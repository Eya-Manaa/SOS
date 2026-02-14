import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCRCcm4P2ig7e_jAGK5qvyve3aksAuv4iI",
  authDomain: "hack-for-hope-90bd7.firebaseapp.com",
  projectId: "hack-for-hope-90bd7",
  storageBucket: "hack-for-hope-90bd7.firebasestorage.app",
  messagingSenderId: "102389533331",
  appId: "1:102389533331:web:1470746b9045def5b11b66"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);