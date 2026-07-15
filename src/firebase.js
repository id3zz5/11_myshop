// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
    apiKey: "AIzaSyDKk56kb2O2PMj0gsOzXrFJnFJHMYtWDk0",
    authDomain: "react-ecsite-2b42f.firebaseapp.com",
    projectId: "react-ecsite-2b42f",
    storageBucket: "react-ecsite-2b42f.firebasestorage.app",
    messagingSenderId: "436274887036",
    appId: "1:436274887036:web:f8ebb7a7ffd20cc0b60cf9"
};



const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
