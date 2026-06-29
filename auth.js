// =========================
// REGISTER USER
// =========================
function registerUser(name, email, password) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(u => u.email === email);
    if (exists) {
        alert("User already exists!");
        return false;
    }

    users.push({
        id: Date.now(),
        name,
        email,
        password
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
    return true;
}

// =========================
// LOGIN USER
// =========================
function loginUser(email, password) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid credentials!");
        return false;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    return true;
}

// =========================
// CURRENT USER
// =========================
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("loggedInUser"));
}

// =========================
// LOGOUT
// =========================
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}