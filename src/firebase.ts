// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCVTPTyvVW5NwifVLuQtWS0jZOt61ZMO8M",
  authDomain: "ayudapatagonia-6fbd2.firebaseapp.com",
  projectId: "ayudapatagonia-6fbd2",
  storageBucket: "ayudapatagonia-6fbd2.firebasestorage.app",
  messagingSenderId: "40588104110",
  appId: "1:40588104110:web:110c10391f4a5906eb783f",
  measurementId: "G-0ZT0X5WET3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);