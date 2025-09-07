// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCYNZmAYaCb9DS1LHpcMKc9sRoseAv6UQs",
  authDomain: "authmain-96f47.firebaseapp.com",
  projectId: "authmain-96f47",
  storageBucket: "authmain-96f47.firebasestorage.app",
  messagingSenderId: "873004221714",
  appId: "1:873004221714:web:f2bb47c96f5145be0a5fcb",
  measurementId: "G-9QT6W9C1ZS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const analytics = getAnalytics(app);

export {app,auth,analytics}