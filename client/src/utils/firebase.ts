// Import the functions you need from the SDKs you need
import {getAuth,GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "login-76baf.firebaseapp.com",
  projectId: "login-76baf",
  storageBucket: "login-76baf.firebasestorage.app",
  messagingSenderId: "1017943495169",
  appId: "1:1017943495169:web:4cd22439d349ee9512e600"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider()

export {auth,provider}