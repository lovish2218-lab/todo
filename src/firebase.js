// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBAwndU2bpTAQ3LTeN5qnKzStBCnRAB298",
  authDomain: "telly-28ecf.firebaseapp.com",
  projectId: "telly-28ecf",
  storageBucket: "telly-28ecf.firebasestorage.app",
  messagingSenderId: "840865130202",
  appId: "1:840865130202:web:7f3b67827b3ced157227e3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
