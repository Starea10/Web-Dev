import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut, deleteUser, updateProfile } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getFirestore, doc, getDoc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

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
export const db = getFirestore(app);
const auth = getAuth(app);

// -------------------- AUTH STATE --------------------
onAuthStateChanged(auth, async (user) => {
    if (user) {
        const userRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userRef);

        if (docSnap.exists()) {
            const userData = docSnap.data();
            document.getElementById("username").innerHTML = userData.username;

            if (userData.role === "admin") {
                const adminBtn = `<li class="nav-item"><a class="nav-link" href="addrecipe.html">Add Recipe</a></li>`;
                document.getElementById("user").insertAdjacentHTML("beforebegin", adminBtn);
            }

            // remove loading screen if exists
            const loading = document.getElementById("loadingScreen");
            if (loading) loading.remove();
        }
    } else {
        window.location.href = "index.html";
    }
});

// -------------------- LOGOUT BUTTON --------------------
document.getElementById("logout").addEventListener("click", (e) => {
    e.preventDefault();
    signOut(auth).then(() => window.location.href = "index.html");
});

// -------------------- CHANGE USERNAME --------------------
document.querySelector(".dropdown-item.change-username")?.addEventListener("click", async () => {
    const user = auth.currentUser;
    if (!user) return;

    const newUsername = prompt("Enter new username:");

    if (!newUsername || newUsername.trim() === "") {
        alert("Username cannot be empty.");
        return;
    }

    try {
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, { username: newUsername });

        // update profile displayName
        await updateProfile(user, { displayName: newUsername });

        alert("Username updated!");

        // update without reload
        document.getElementById("username").innerText = newUsername;

    } catch (error) {
        console.error(error);
        alert("Error updating username.");
    }
});

// -------------------- DELETE ACCOUNT --------------------
document.querySelector(".dropdown-item.delete-account")?.addEventListener("click", async () => {
    const user = auth.currentUser;
    if (!user) return;

    const confirmDelete = confirm("Are you sure you want to delete your account? This cannot be undone.");
    if (!confirmDelete) return;

    try {
        // delete Firestore user document
        await deleteDoc(doc(db, "users", user.uid));

        // delete auth user
        await deleteUser(user);

        alert("Account deleted.");

        window.location.href = "index.html";

    } catch (error) {
        console.error(error);
        alert("You may need to re-login before deleting your account.");
    }
});
