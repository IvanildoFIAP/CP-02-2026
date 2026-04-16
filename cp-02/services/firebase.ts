import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCCFfD2ufhsjFGmKAZtnAmqRwKD9rBNE7Q",
  authDomain: "cp-02-82074.firebaseapp.com",
  projectId: "cp-02-82074",
  storageBucket: "cp-02-82074.firebasestorage.app",
  messagingSenderId: "306130662866",
  appId: "1:306130662866:web:cd0aa989f078838892040b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);