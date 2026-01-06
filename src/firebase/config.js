
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBCFmGESWSHVFG8Q6zt9_MRKztJxU6wGFk",
  authDomain: "bebold-f3d40.firebaseapp.com",
  projectId: "bebold-f3d40",
  storageBucket: "bebold-f3d40.firebasestorage.app",
  messagingSenderId: "518988113924",
  appId: "1:518988113924:web:5091a22158bfcef1f02d51"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
