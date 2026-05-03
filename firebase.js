// Firebase config for Expo / React Native
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDnXX7Bs54F5a7YzW8S5Hn0ZCt3mPKu5gY",
  authDomain: "iram-776cd.firebaseapp.com",
  projectId: "iram-776cd",
  storageBucket: "iram-776cd.firebasestorage.app",
  messagingSenderId: "356837190760",
  appId: "1:356837190760:web:72132a36d29c524ce39fdd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Export app
export default app;
