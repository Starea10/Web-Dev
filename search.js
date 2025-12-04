import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { collection, getDocs, query, orderBy, startAt, endAt} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js"; 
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

var foodArr = [];

document.addEventListener('DOMContentLoaded', function() {
    loadFood();
})

async function loadFood(){
    const dishes = document.getElementById('theresults');
    const foods = new Map();
    const searchedFoods = new Map();
    var ingredients = [];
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
                    var keywords = value.ingredient_keyword;
                    console.log(key);
                    const content = `
                                        
                                            <div class="col">
                                            <a href="dish.html?foodId=${foodId}">
                                            <div class="card">
                                                <img src=${foodImg} width="210" height="100" class="card-img-top" alt="${foodName}">
                                                <div class="card-body">
                                                <h5 class="card-title">${foodName}</h5>
                                                <p class="card-text foodDesc">${foodDescription}</p>
                                            </div>
                                            </div>
                                            </a>
                                        </div>
                                        
                                    
                                    `
                        dishes.innerHTML += content;
                    for(x = 0; x < keywords.length; x++){
                        if(!ingredients.includes(keywords[x])){
                            ingredients.push(keywords[x]);
                            if(x < keywords.length / 2){
                                const list1 = document.getElementById("list-group-1");
                                const content = `<li class="list-group-item">
                                                    <input class="form-check-input me-1" type="checkbox" value="" id="first-box">
                                                    <label class="form-check-label stretched-link" for="first-box">${keywords[x]}</label>
                                                </li>`;
                                list1.innerHTML += content;
                            }else{
                                const list2 = document.getElementById("list-group-2");
                                const content = `<li class="list-group-item">
                                                    <input class="form-check-input me-1" type="checkbox" value="" id="first-box">
                                                    <label class="form-check-label stretched-link" for="first-box">${keywords[x]}</label>
                                                </li>`;
                                list2.innerHTML += content;
                            }
                        }
                    }
                    

                    
        });
    

}

// async function search(){
//     const s = document.getElementById('search').value;
//     const foodRef = collection(db, "foods");
//     const q = query(foodRef, where("recipe_name", "==", s));
//     const querySnapshot = getDocs(q);
//     querySnapshot.forEach((doc)=>{
//         searchedFoods.set(doc.id, doc.data());
//     }
//     );

//     foods.forEach((value, key)=>{
//                     var foodId = key;
//                     var foodImg = value.image;
//                     var foodName = value.recipe_name;
//                     var foodDescription = value.description;
//                     var keywords = value.ingredient_keyword;
//                     console.log(key);
//                     const content = `
                                        
//                                             <div class="col">
//                                             <a href="dish.html?foodId=${foodId}">
//                                             <div class="card">
//                                                 <img src=${foodImg} width="210" height="100" class="card-img-top" alt="${foodName}">
//                                                 <div class="card-body">
//                                                 <h5 class="card-title">${foodName}</h5>
//                                                 <p class="card-text foodDesc">${foodDescription}</p>
//                                             </div>
//                                             </div>
//                                             </a>
//                                         </div>
                                        
                                    
//                                     `
//                         dishes.innerHTML += content;

// })