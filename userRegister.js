// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {getAuth, createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js"; 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAJ6wNrCm9WlJLWphQYqXr1fjcfOn_JYf0",
  authDomain: "meal-planner-14636.firebaseapp.com",
  databaseURL: "https://meal-planner-14636-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "meal-planner-14636",
  storageBucket: "meal-planner-14636.firebasestorage.app",
  messagingSenderId: "428080603115",
  appId: "1:428080603115:web:d27fdc03cfa4df20e783ae",
  measurementId: "G-D30BQK5W9S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
var errMessage = document.getElementById('error');

document.getElementById('submit').addEventListener("click", function(event){
    event.preventDefault();
    const usernameInput = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    createUserWithEmailAndPassword(auth, email, password).then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
        const userRef = doc(db, 'users', user.uid);
        setDoc(userRef, { 
            username: usernameInput,
            role: "user" 
            }, { merge: true })
        .then(()=>{
            window.location.href = "home.html";
        })
        .catch((error)=>{
            errMessage.innerHTML = "Error writing to the database. ";
            errMessage.innerHTML += error;
        });
            })
        .catch((error) => {
            console.log(error);
            errMessage.innerHTML = "Insufficient information.";
        });
    });

document.getElementById('back').addEventListener("click", function(event){
    window.location.href = "login.html";
    });

