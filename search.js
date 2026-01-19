import { db } from "./app.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// Elements
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("search");
const resultsContainer = document.getElementById("theresults");
const list1 = document.getElementById("list-group-1");
const list2 = document.getElementById("list-group-2");

let foods = [];
let ingredients = new Set();

document.addEventListener("DOMContentLoaded", loadFoods);

// Load all foods and generate ingredient checkboxes
async function loadFoods() {
    const snapshot = await getDocs(collection(db, "foods"));
    snapshot.forEach(doc => {
        const food = doc.data();
        food.id = doc.id;
        foods.push(food);
        food.ingredient_keyword.forEach(ing => ingredients.add(ing));
    });
    renderFoods(foods);
    renderIngredientCheckboxes();
}

// Render food cards
function renderFoods(list) {
    resultsContainer.innerHTML = "";
    if (list.length === 0) {
        resultsContainer.innerHTML = "<p>No results found</p>";
        return;
    }
    list.forEach(f => {
        resultsContainer.innerHTML += `
        <div class="col">
            <a href="dish.html?foodId=${f.id}">
                <div class="card">
                    <img src="${f.image}" class="card-img-top" height="100">
                    <div class="card-body">
                        <h5 class="card-title">${f.recipe_name}</h5>
                        <p class="card-text foodDesc">${f.description}</p>
                    </div>
                </div>
            </a>
        </div>`;
    });
}

// Generate ingredient checkboxes
function renderIngredientCheckboxes() {
    let index = 0;
    let ingredient
    ingredients.forEach(ing => {
        const checkbox = `
        <li class="list-group-item">
            <input class="form-check-input ingredient-box" type="checkbox" value="${ing}">
            <label>${ing}</label>
        </li>`;
        if (index % 2 === 0) list1.innerHTML += checkbox;
        else list2.innerHTML += checkbox;
        index++;
    });
    document.querySelectorAll(".ingredient-box").forEach(cb => cb.addEventListener("change", filterByIngredients));
}

// Search by name
searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const text = searchInput.value.toLowerCase();
    const filtered = foods.filter(f => f.recipe_name.toLowerCase().includes(text));
    renderFoods(filtered);
});

// Filter by ingredients
function filterByIngredients() {
    const selected = [...document.querySelectorAll(".ingredient-box:checked")].map(c => c.value.toLowerCase());
    if (selected.length === 0) {
        renderFoods(foods);
        return;
    }
    const filtered = foods.filter(f =>
        selected.every(ing => f.ingredient_keyword.map(x => x.toLowerCase()).includes(ing))
    );
    renderFoods(filtered);
}
