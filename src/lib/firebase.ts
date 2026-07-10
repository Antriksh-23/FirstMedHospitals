import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZ4qaw2JKbCbgGo65xxHqRPOEAm_SMmsU",
  authDomain: "firstmed-hospitals.firebaseapp.com",
  projectId: "firstmed-hospitals",
  storageBucket: "firstmed-hospitals.firebasestorage.app",
  messagingSenderId: "470735885876",
  appId: "1:470735885876:web:4a64f5380829cfd3881c61"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth and Firestore instances
export const auth = getAuth(app);
export const db = getFirestore(app);
