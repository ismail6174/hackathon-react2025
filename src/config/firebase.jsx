import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBdqrc5tGTUvylA0q1Evk015OWx9l1MQ60",
  authDomain: "hackthon6174.firebaseapp.com",
  projectId: "hackthon6174",
  storageBucket: "hackthon6174.firebasestorage.app",
  messagingSenderId: "671237616979",
  appId: "1:671237616979:web:725734a9486c6b7a811da6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);



export const googleProvider = new GoogleAuthProvider();

