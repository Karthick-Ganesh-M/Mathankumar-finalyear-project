import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "touristsafety-b8ec7.firebaseapp.com",
  projectId: "touristsafety-b8ec7",
  storageBucket: "touristsafety-b8ec7.appspot.com",
  messagingSenderId: "888119460137",
  appId: "1:888119460137:web:1eac57dd9417d374d7b738"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);