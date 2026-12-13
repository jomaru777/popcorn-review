
//Firebaseの初期化
import { initializeApp } from "firebase/app";
//import { getFirestore } from "firebase/firestore";
import { getFirestore, collection, getDocs } from 'firebase/firestore/lite';
import { getAuth } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBvqJm_jNHpco0aQjr-KOFhixJ-_CfW0Ww",
  authDomain: "popcorn-review-9fe4e.firebaseapp.com",
  projectId: "popcorn-review-9fe4e",
  storageBucket: "popcorn-review-9fe4e.firebasestorage.app",
  messagingSenderId: "852912443191",
  appId: "1:852912443191:web:05ac1458d9a1182f7ed4b2",
  measurementId: "G-K1N8W8FVPE"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
