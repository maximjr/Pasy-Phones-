import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB5v2DEJWP-utE14oeps2LJ5MkNO8p2pe0",
  authDomain: "passy-928bf.firebaseapp.com",
  projectId: "passy-928bf",
  storageBucket: "passy-928bf.firebasestorage.app",
  messagingSenderId: "193923631082",
  appId: "1:193923631082:web:ad140ec1df77b427df1493"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export { app };
