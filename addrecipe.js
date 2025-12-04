// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {getAuth, onAuthStateChanged, signOut} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { doc, getDoc, collection, addDoc} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js"; 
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
                const userNavBar = document.getElementById('userNavBar');

                const userData = docSnap.data();
                userName.innerHTML = userData.username;

                if(userData.role == "admin"){
                const content = `
                    <li class="nav-item">
                    <a class="nav-link active" aria-current="page" href="#">Add Recipe</a>
                    </li>
                     `
                document.getElementById('user').insertAdjacentHTML("beforebegin", content);
                document.getElementById('loadingScreen').remove();
                }else{
                    window.location.href = "index.html";
                }}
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

document.getElementById('addrecipe').addEventListener("click", async (e)=>{
    e.preventDefault();
    const cloud_name = 'dczt1fjpr';
    const upload_preset = 'Transformed';
    const error = document.getElementById("error");

    const file = uploadedFiles[0];

    if (!file) {
        error.innerHTML= 'Please select an image to upload.';
        return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', upload_preset);

    const uploadUrl = `https://api.cloudinary.com/v1_1/${cloud_name}/upload`;

    try {
        const response = await fetch(uploadUrl, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const docRef = await addDoc(collection(db, "foods"), {
            recipe_name: document.getElementById('recipe_name').value,
            description: document.getElementById('foodDescription').value,
            tools: toolItem,
            ingredients: ingredientItem,
            ingredient_keyword: ingredientKeywordItem,
            instructions: document.getElementById('foodInstruction').value,
            image: data.secure_url,
            calorie_counter: parseFloat(document.getElementById('calorie').value)

            
            }
        )
        window.location.href = `dish.html?foodId=${docRef.id}`;
        
        // You can now use data.secure_url to display or store the image URL
    } catch (err) {
        error.innerHTML = 'Error uploading image:', err;
    }
})
  
