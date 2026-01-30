// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";  // ✅ Autenticación
import { getFirestore } from "firebase/firestore"; // ✅ Firestore
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDEzPeFMxQ3O3n_zz-ZZnT8sjtv8hIAr-s",
  authDomain: "compass-af9c2.firebaseapp.com",
  projectId: "compass-af9c2",
  storageBucket: "compass-af9c2.firebasestorage.app",
  messagingSenderId: "778339172726",
  appId: "1:778339172726:web:5798855fd7724f67413a57",
  measurementId: "G-8WDZL4NJ6W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app); // ✅ Inicializar Firestore
const analytics = getAnalytics(app);

export { app, auth, db }; // ✅ Exportar `db` también
