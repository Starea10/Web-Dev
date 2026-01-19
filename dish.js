import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import {getAuth, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { collection, getDocs, doc, getDoc, arrayUnion, updateDoc} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js"; 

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


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const params = new URLSearchParams(window.location.search);
const foodId = params.get('foodId');

document.addEventListener('DOMContentLoaded', function() {
    loadFood();
    displayFood();
})

async function loadFood(){
    const dishes = document.getElementById('dishes');
    const foods = new Map();

    const querySnapshot = await getDocs(collection(db, "foods"));
        querySnapshot.forEach((doc) => {
            if(doc.id != foodId){
            foods.set(doc.id, doc.data());
            }
        });
        foods.forEach((value, key)=>{
                    var foodId = key;
                    var foodImg = value.image;
                    var foodName = value.recipe_name;
                    var foodDescription = value.description;
                    console.log(key);
                        const content = `
                                        
                                            <div class="col-4 mt-2">
                                                
                                                <div class="card">
                                                <a href="dish.html?foodId=${foodId}">

                                                    <img src="${foodImg}" width: 50px; style="object-fit: cover;" class="card-img-top" alt="${foodName}">
                                                    <div class="card-body">
                                                        <h5 class="card-title">${foodName}</h5>
                                                        <p class="card-text">${foodDescription}</p>
                                                    </div>
                                                    </a>
                                                </div>

                                                
                                                
                                            </div>
                                        
                                    
                                    `
                        dishes.innerHTML += content;
                    }
        );

        // const loadFoodPage = document.getElementById("loadFood");
        // loadFoodPage.addEventListener( "click", function(e){
        //     e.preventDefault();
        //     var foodId = loadFoodPage.dataset.id;
        //     window.location.href = `dish.html?foodId=${foodId}`;
                

        // }
        // );
}
async function displayFood(){
    const foodRef = doc(db, "foods", foodId);
    const docSnap = await getDoc(foodRef);

    const foodTitle = document.getElementById('foodTitle');
    const foodImg = document.getElementById('foodImg');
    const foodDescription = document.getElementById('foodDescription');

    if (docSnap.exists()) {
        foodImg.src = docSnap.data().image;
        foodTitle.innerHTML = docSnap.data().recipe_name;
        foodDescription.innerHTML = "";
        const foodToolList = docSnap.data().tools;
        const ingredients = docSnap.data().ingredients;
        const foodInstruction = docSnap.data().instructions;
        const foodCalorie = docSnap.data().calorie_counter;
        const food_nutritional_info = docSnap.data().nutritional_info;

        document.getElementById('foodToolList').innerHTML = "";
        document.getElementById('ingredients').innerHTML = "";
        document.getElementById('foodInstruction').innerHTML = "<h3>Instructions</h3>";
        document.getElementById('nutritional_info').innerHTML = "<h3><b>Nutritional Info:</b></h3>";


        var text = docSnap.data().description;
        var lines = text.split(/\r?\n/);

        for(var x = 0; x < lines.length; x++){
            const newParagraph = document.createElement('p');
            newParagraph.textContent = lines[x];
            foodDescription.appendChild(newParagraph);
        }

        for(var x = 0; x < foodToolList.length; x++){
            const content = `<li class="list-group-item">${foodToolList[x]}</li>`
            document.getElementById('foodToolList').innerHTML += content;
        }

        for(var x = 0; x < ingredients.length; x++){
            const content = `<li class="list-group-item">${ingredients[x]}</li>`
            document.getElementById('ingredients').innerHTML += content;
        }

        text = foodInstruction;
        lines = text.split(/\r?\n/);

        for(var x = 0; x < lines.length; x++){
            const newParagraph = document.createElement('p');
            newParagraph.textContent = lines[x];
            newParagraph.className = "text-start";
            document.getElementById('foodInstruction').appendChild(newParagraph);
        }

        document.getElementById('foodCalorie').innerHTML = `<h3><b>Calorie: ${foodCalorie}</b></h3>`;

        text = food_nutritional_info;
        lines = text.split(/\r?\n/);

        for(var x = 0; x < lines.length; x++){
            const newParagraph = document.createElement('p');
            newParagraph.textContent = lines[x];
            newParagraph.className = "text-center";
            document.getElementById('nutritional_info').appendChild(newParagraph);
        }

        } else {
            window.location.href = "index.html";
        }
}

document.getElementById('addToMealPlanner').addEventListener("click", function(e){
    e.preventDefault();
    document.getElementById('form').innerHTML = `
        <form onsubmit="return false;">
            <div class="row g-2">
                    <div class="mt-2 text-center">
                        <input type="date" id="dateMeal">
                        <button id="submitBtn" type="submit" class="btn btn-success btn-lg">Submit</button>
                    </div>
            </div>
        </form>
    `;

    document.getElementById('submitBtn').addEventListener("click", function(e){
        e.preventDefault();
        console.log(user);
        const btn = document.getElementById("submitBtn");
        btn.disabled = true;
        const errMessage = document.getElementById('error');
        const date = document.getElementById('dateMeal').value;

        if(date == ""){
            errMessage.innerHTML = "Fill up the fields.";
            btn.disabled = false;
            return;
        }
        const newDate = new Date(date);

        const year = newDate.getFullYear();
        const month = newDate.getMonth() + 1; // 0-indexed (January is 0)
        const day = newDate.getDate();
        
        onAuthStateChanged(auth, (user) => {

        if(user){
            const userRef = doc(db, 'users', user.uid);
            const fieldPath = `meal_planner.${month}${day}${year}`;
                updateDoc(userRef, { 
                    [fieldPath]: arrayUnion(foodId)
                    })
                .then(()=>{
                    window.location.href = "planner.html";
                })
                .catch((error)=>{
                    errMessage.innerHTML = "Error writing to the database. ";
                    errMessage.innerHTML += error;
                    btn.disabled = false;
                });
        }
    })
    })
})
