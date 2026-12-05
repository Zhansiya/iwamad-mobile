// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAoSQqpRukXJqfKgSht35LfW7c2zRPLq4U",
  authDomain: "iwamad-chat-da031.firebaseapp.com",
  databaseURL: "https://iwamad-chat-da031-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "iwamad-chat-da031",
  storageBucket: "iwamad-chat-da031.firebasestorage.app",
  messagingSenderId: "898712104522",
  appId: "1:898712104522:web:e1a11cae225139786740b3"
};


// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });