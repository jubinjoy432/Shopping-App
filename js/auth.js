// Authentication Logic

document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");

    if (registerForm) {
        registerForm.addEventListener("submit", handleRegister);
    }

    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }
});

function handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;

    // Validation
    if (password.length < 6) {
        showSnackbar("Password must be at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showSnackbar("Passwords do not match.");
        return;
    }

    const users = getUsers();

    // Check duplicate email
    if (users.some(u => u.email === email)) {
        showSnackbar("Email already registered.");
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);
    saveUsers(users);

    showSnackbar("Registration successful! Redirecting...");
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
}

function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    // Admin Check
    if (email === "admin@gmail.com" && password === "admin123") {
        setLoggedInUser(email);
        showSnackbar("Welcome Admin!");
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
        return;
    }

    // User Check
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        setLoggedInUser(user.email);
        showSnackbar("Login successful!");
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    } else {
        showSnackbar("Invalid credentials.");
    }
}
