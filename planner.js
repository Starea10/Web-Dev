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

var userMealPlanner = {};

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
                userMealPlanner = userData.meal_planner;
                document.getElementById('user').insertAdjacentHTML("beforebegin", content);
                
generateCalendar();
                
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

      


const yearSelect = document.getElementById("yearSelect");
const monthSelect = document.getElementById("monthSelect");
const calendarTable = document.getElementById("calendarTable");
const prevBtn = document.getElementById("prevMonth");
const nextBtn = document.getElementById("nextMonth");

// Load years 2020–2100
for (let y = 2020; y <= 2100; y++) {
    let option = document.createElement("option");
    option.value = y;
    option.textContent = y;
    yearSelect.appendChild(option);
}


let today = new Date();
yearSelect.value = today.getFullYear();
monthSelect.value = today.getMonth();


function generateCalendar() {
    let year = parseInt(yearSelect.value);
    let month = parseInt(monthSelect.value);
    const calorie = document.getElementById('calorie');
    calorie.innerText = 0;

    calendarTable.innerHTML = `
        <tr>
            <th>Su</th><th>Mo</th><th>Tu</th><th>We</th>
            <th>Th</th><th>Fr</th><th>Sa</th>
        </tr>
    `;

    let firstDay = new Date(year, month, 1).getDay();
    let daysInMonth = new Date(year, month + 1, 0).getDate();
    let currentDay = 1;
    let row = document.createElement("tr");

    
    for (let i = 0; i < 7; i++) {
        let cell = document.createElement("td");
        if (i >= firstDay) {
            cell.innerHTML = `
                <span class="day-number">${currentDay}</span>
            `;
            if(userMealPlanner.hasOwnProperty(`${month+1}${currentDay}${year}`)){
                
                
                for(let x = 0; x < userMealPlanner[`${month+1}${currentDay}${year}`].length; x++){
                    var totalCalorie = parseInt(calorie.innerText);
                    const foodRef = doc(db, 'foods', userMealPlanner[`${month+1}${currentDay}${year}`][x]);
                    getDoc(foodRef)
                    .then((docSnap)=>{
                    if(docSnap.exists()){
                        const foodData = docSnap.data();
                        console.log(foodData.calorie_counter);
                        cell.innerHTML += `<img src="${foodData.image}">`
                        totalCalorie += foodData.calorie_counter;
                        calorie.innerText = totalCalorie;
                        console.log(totalCalorie);
                    }
                    else{
//                         db.collection("cities").doc("DC").delete().then(() => {
//     console.log("Document successfully deleted!");
// }).catch((error) => {
//     console.error("Error removing document: ", error);
// });
                    }
                
            })
        .catch((error)=>{
            alert("Error fetching database. ", error);
        })
                
            }
        }
            currentDay++;
        }
        row.appendChild(cell);
    }
    calendarTable.appendChild(row);

    
    while (currentDay <= daysInMonth) {
        row = document.createElement("tr");
        for (let i = 0; i < 7; i++) {
            let cell = document.createElement("td");
            if (currentDay <= daysInMonth) {
                cell.innerHTML = `
                    <span class="day-number">${currentDay}</span>
                `;

                if(userMealPlanner.hasOwnProperty(`${month+1}${currentDay}${year}`)){
                
                
                for(let x = 0; x < userMealPlanner[`${month+1}${currentDay}${year}`].length; x++){
                    var totalCalorie = parseInt(calorie.innerText);
                    const foodRef = doc(db, 'foods', userMealPlanner[`${month+1}${currentDay}${year}`][x]);
                    getDoc(foodRef)
                    .then((docSnap)=>{
                    if(docSnap.exists()){
                        const foodData = docSnap.data();
                        console.log(foodData.calorie_counter);
                        cell.innerHTML += `<img src="${foodData.image}">`
                        totalCalorie += foodData.calorie_counter;
                        calorie.innerText = totalCalorie;
                        console.log(totalCalorie);
                    }
                    else{
                        console.log("No food exists!!!");
                    }
                
            })
        .catch((error)=>{
            alert("Error fetching database. ", error);
        })
                
            }
        }
                currentDay++;
            }
            row.appendChild(cell);
        }
        calendarTable.appendChild(row);
    }
}


yearSelect.onchange = generateCalendar;
monthSelect.onchange = generateCalendar;


prevBtn.onclick = () => {
    let month = parseInt(monthSelect.value);
    let year = parseInt(yearSelect.value);
    month--;
    if (month < 0) {
        month = 11;
        year--;
        if (year < 2020) year = 2020;
    }
    yearSelect.value = year;
    monthSelect.value = month;
    generateCalendar();
};

nextBtn.onclick = () => {
    let month = parseInt(monthSelect.value);
    let year = parseInt(yearSelect.value);
    month++;
    if (month > 11) {
        month = 0;
        year++;
        if (year > 2100) year = 2100;
    }
    yearSelect.value = year;
    monthSelect.value = month;
    generateCalendar();
};
