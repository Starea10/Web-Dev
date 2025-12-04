import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js"; 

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

document.getElementById('login').addEventListener("click", function(event){
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    signInWithEmailAndPassword(auth, email, password).then((userCredential) => {
        window.location.href = "home.html";
            })
        .catch((error) => {
            document.getElementById('error').innerHTML = "The email or password is incorrect.";
        });

    });

document.getElementById('signup').addEventListener("click", function(event){
        window.location.href = "register.html";
    });

document.getElementById('googleLogin').addEventListener("click", function(event){
    event.preventDefault();
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)

    .then(result => {
        const user = result.user;
        const userRef = doc(db, 'users', user.uid);
                getDoc(userRef)
                .then((docSnap)=>{
                    if(docSnap.exists()){
                        window.location.href = "home.html";
                    }
                    else{
                        setDoc(userRef, { 
                                    username: user.displayName,
                                    role: "user" 
                                    }, { merge: true })
                                .then(()=>{
                                    window.location.href = "home.html";
                                })
                                .catch((error)=>{
                                    errMessage.innerHTML = "Error writing to the database. ";
                                    errMessage.innerHTML += error;
                                });
                    }
                });
    })
    .catch((error) => {
            document.getElementById('error').innerHTML = "Something went wrong with linking Google account. Please try again.";
        });
});