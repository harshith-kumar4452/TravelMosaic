import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBaBVabXHlU7BkmHFGQO_bprm2Lvjg52VY",
  authDomain: "travelmosaic-2c45d.firebaseapp.com",
  projectId: "travelmosaic-2c45d",
  storageBucket: "travelmosaic-2c45d.firebasestorage.app",
  messagingSenderId: "254402073208",
  appId: "1:254402073208:web:13a31aa0e2bd8c4888138d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
