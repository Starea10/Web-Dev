// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {getAuth, onAuthStateChanged, signOut} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { doc, getDoc} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js"; 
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
export const db = getFirestore(app);


onAuthStateChanged(auth, (user)=>{
    if(user){
        const userRef = doc(db, 'users', user.uid);
        getDoc(userRef)
        .then((docSnap)=>{
            if(docSnap.exists()){
                const userName = document.getElementById('username');

                const userData = docSnap.data();
                userName.innerHTML = userData.username;

                if(userData.role == "admin"){
                const content = `
                    <li class="nav-item">
                    <a class="nav-link" href="addrecipe.html">Add Recipe</a>
                    </li>
                     `
                document.getElementById('user').insertAdjacentHTML("beforebegin", content);

                
                }
                document.getElementById('loadingScreen').remove();
            }
            else{
                console.log("No user exists!!!");
            }
        })
        .catch((error)=>{
            console.log("Error fetching database. ", error);
        })
    }
    else{
        window.location.href = "index.html"
    }
})

const logout = document.getElementById("logout");
logout.addEventListener( "click", function(e){
    e.preventDefault();
    signOut(auth).then(() => {
            console.log("User signed out successfully.");
            window.location.href = "index.html"
        }).catch((error) => {
            alert("Error signing out:", error);
        });

})

      
