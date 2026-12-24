import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const app = initializeApp({
  apiKey: import.meta.env.REACT_APP_FB_API_KEY,
  authDomain: "shopio-a790f.firebaseapp.com",
  projectId: "shopio-a790f",
  storageBucket: "shopio-a790f.appspot.com",
  messagingSenderId: "965220452705",
  appId: "1:965220452705:web:c09598e0d79c09dbaa5d20",
});

export const auth = getAuth(app);
export const db = getFirestore(app);
