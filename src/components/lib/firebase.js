import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyBeGueWEZBp5QspxyW3C0bu6qKwYvYB3ws",
    authDomain: "uet-panda.firebaseapp.com",
    projectId: "uet-panda",
    storageBucket: "uet-panda.firebasestorage.app",
    messagingSenderId: "268564504809",
    appId: "1:268564504809:web:b469cc90275a66eb05d078",
    measurementId: "G-4VJL1D2CRY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;