// =========================
// USER AUTH
// =========================

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("loggedInUser"));
}

function setCurrentUser(user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
}

// =========================
// WORKOUT STORAGE
// =========================

function getWorkouts() {
    return JSON.parse(localStorage.getItem("workouts")) || [];
}

function setWorkouts(data) {
    localStorage.setItem("workouts", JSON.stringify(data));
}

// =========================
// REGISTER (if needed fallback)
// =========================

function registerUser(name, email, password) {
    let users = getUsers();

    let exists = users.find(u => u.email === email);
    if (exists) {
        alert("User already exists!");
        return false;
    }

    let newUser = {
        id: Date.now(),
        name,
        email,
        password
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    return true;
}

// =========================
// LOGIN LOGIC (if login page uses it)
// =========================

function loginUser(email, password) {
    let users = getUsers();

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid credentials!");
        return false;
    }

    setCurrentUser(user);
    return true;
}

// =========================
// ADD / EDIT WORKOUT
// =========================

document.addEventListener("submit", function (e) {

    if (e.target.id !== "workoutForm") return;

    e.preventDefault();

    let user = getCurrentUser();
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    let workouts = getWorkouts();

    let editData = localStorage.getItem("editWorkout");
    let editId = editData ? JSON.parse(editData).id : null;

    let workout = {
        id: editId ? editId : Date.now(),
        userId: user.id,
        date: document.getElementById("date").value,
        exercise: document.getElementById("exercise").value,
        steps: Number(document.getElementById("steps").value),
        duration: Number(document.getElementById("duration").value),
        calories: Number(document.getElementById("calories").value)
    };

    if (editId) {
        workouts = workouts.map(w => w.id === editId ? workout : w);
        localStorage.removeItem("editWorkout");
    } else {
        workouts.push(workout);
    }

    setWorkouts(workouts);

    e.target.reset();

    window.location.href = "index.html";
});

// =========================
// DELETE WORKOUT
// =========================

function deleteWorkout(id) {
    let workouts = getWorkouts();
    workouts = workouts.filter(w => w.id !== id);
    setWorkouts(workouts);
    loadDashboard();
}

// =========================
// EDIT WORKOUT
// =========================

function editWorkout(id) {
    let workouts = getWorkouts();
    let w = workouts.find(item => item.id === id);

    if (!w) return;

    localStorage.setItem("editWorkout", JSON.stringify(w));

    window.location.href = "add.html";
}

// =========================
// DASHBOARD
// =========================

let myChart;

function loadDashboard() {

    let user = getCurrentUser();
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    let workouts = getWorkouts().filter(w => w.userId === user.id);

    let steps = 0;
    let calories = 0;
    let duration = 0;

    let table = document.getElementById("historyTable");
    if (!table) return;

    table.innerHTML = "";

    workouts.forEach(w => {

        steps += w.steps;
        calories += w.calories;
        duration += w.duration;

        table.innerHTML += `
            <tr>
                <td>${w.date}</td>
                <td>${w.exercise}</td>
                <td>${w.steps}</td>
                <td>${w.duration}</td>
                <td>${w.calories}</td>
                <td>
                    <button onclick="editWorkout(${w.id})">Edit</button>
                    <button onclick="deleteWorkout(${w.id})">Delete</button>
                </td>
            </tr>
        `;
    });

    // totals
    document.getElementById("stepsTotal").innerText = steps;
    document.getElementById("caloriesTotal").innerText = calories;
    document.getElementById("durationTotal").innerText = duration;

    // progress
    let progress = document.getElementById("stepProgress");
    if (progress) progress.value = steps;

    let progressText = document.getElementById("progressText");
    if (progressText) progressText.innerText = steps;

    // chart
    let ctx = document.getElementById("myChart");

    if (ctx) {
        if (myChart) myChart.destroy();

        myChart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: workouts.map(w => w.date),
                datasets: [{
                    label: "Steps",
                    data: workouts.map(w => w.steps),
                    backgroundColor: "#3b82f6"
                }]
            }
        });
    }
}

// =========================
// AUTO INIT
// =========================

if (window.location.pathname.includes("index.html")) {
    loadDashboard();
}