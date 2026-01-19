// Import Firebase functions
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// Firebase configuration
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

const errMessage = document.getElementById('error');

// ---------------- REGISTER USER ----------------
document.getElementById('submit').addEventListener("click", async function(event){
    event.preventDefault();

    const usernameInput = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    // ---------------- VALIDATION ----------------
    if(!usernameInput || !email || !password){
        errMessage.innerText = "Please fill in all fields.";
        return;
    }

    if(password.length < 6){
        errMessage.innerText = "Password must be at least 6 characters long.";
        return;
    }

    try {
        // Create user with email/password
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update Firebase Auth profile with username
        await updateProfile(user, { displayName: usernameInput });

        // Add user to Firestore "users" collection
        await setDoc(doc(db, 'users', user.uid), {
            username: usernameInput,
            role: "user"
        }, { merge: true });

        // Redirect to home page after successful signup
        window.location.href = "home.html";

    } catch (error) {
        console.error(error);
        // Display the actual error message from Firebase
        errMessage.innerText = error.message;
    }
});

// ---------------- BACK BUTTON ----------------
document.getElementById('back').addEventListener("click", function(event){
    event.preventDefault();
    window.location.href = "login.html";
});
