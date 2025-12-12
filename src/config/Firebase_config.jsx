// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDzCzVRtVLtL2fW3vfUyKG6s8wpDlIMPyQ",
  authDomain: "fir-project-78108.firebaseapp.com",
  projectId: "fir-project-78108",
  storageBucket: "fir-project-78108.firebasestorage.app",
  messagingSenderId: "199777397904",
  appId: "1:199777397904:web:11cb6e5a061cd022ccfc15",
  measurementId: "G-9ETMC88X9J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const googleProvider =new GoogleAuthProvider()
export const db = getFirestore(app);

