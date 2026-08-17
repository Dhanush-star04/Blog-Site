// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyABTLWyzUiBz5eGSOggsRPA3M5zvu7jLOE",
  authDomain: "blog-app-d75c8.firebaseapp.com",
  projectId: "blog-app-d75c8",
  storageBucket: "blog-app-d75c8.firebasestorage.app",
  messagingSenderId: "344020322990",
  appId: "1:344020322990:web:e8033b31581c45a6487b3f",
  measurementId: "G-TV3HRLM5S0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;