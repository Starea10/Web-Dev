import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { collection, getDocs} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js"; 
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
export const db = getFirestore(app);

document.addEventListener('DOMContentLoaded', function() {
    loadFood();
})

async function loadFood(){
    const recommended = document.getElementById('recommended');
    const dishes = document.getElementById('dishes');
    const foods = new Map();
    var x = 0;

    const querySnapshot = await getDocs(collection(db, "foods"));
        querySnapshot.forEach((doc) => {
            foods.set(doc.id, doc.data());
        });


        foods.forEach((value, key)=>{
                    var foodId = key;
                    var foodImg = value.image;
                    var foodName = value.recipe_name;
                    var foodDescription = value.description;
                    console.log(key);
                    if( x + 1 == 1){
                    const content = `
                    <div class="row g-5 justify-content-evenly">
                        <div class="col-lg-6">
                            <div class="card">
                                <div class="row g-0">
                                    <div class="col-6 col-md-5">
                                        <img src = ${foodImg} style="object-fit: cover; height: 100%;" class="img-fluid card-img rounded-start">
                                    </div>
                                    <div class="col-6 col-md-7">
                                        <div class="card-body">
                                            <h4 class="card-title">${foodName}</h5>
                                            <p class="card-text foodDesc">${foodDescription}</p>
                                            <button class="btn btn-info" data-id = "${foodId}" id="loadFood">See More</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    `
                recommended.innerHTML = content;
                x += 1;

                
                    }else{
                        const content = `
                                        
                                            <div class="col-4 mt-2">
                                                
                                                <div class="card">
                                                <a href="dish.html?foodId=${foodId}">

                                                    <img src="${foodImg}" width=250 height= 250 style="object-fit: cover;" class="card-img-top" alt="${foodName}">
                                                    <div class="card-body">
                                                        <h5 class="card-title">${foodName}</h5>
                                                        <p class="card-text foodDesc">${foodDescription}</p>
                                                    </div>
                                                    </a>
                                                </div>
                                        
                                    
                                    `
                        dishes.innerHTML += content;
                    x += 1;
                    }

                    const loadFoodPage = document.getElementById("loadFood");
                loadFoodPage.addEventListener( "click", function(e){
                    e.preventDefault();
                    var foodId = loadFoodPage.dataset.id;
                    window.location.href = `dish.html?foodId=${foodId}`;
                        
                }
                    );
        });
}