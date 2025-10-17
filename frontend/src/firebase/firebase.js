// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWOr6rJO8bWCI-epnppA5LQ_EZq7tsrf8",
  authDomain: "resume-analyser-b1fb3.firebaseapp.com",
  projectId: "resume-analyser-b1fb3",
  storageBucket: "resume-analyser-b1fb3.firebasestorage.app",
  messagingSenderId: "72471701151",
  appId: "1:72471701151:web:83a48f35b956ba07c5e4aa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();