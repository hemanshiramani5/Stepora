
/* =====================================
   STEPORA - AUTHENTICATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const USERS_KEY = "steporaUsers";
    const SESSION_KEY = "steporaCurrentUser";

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");

    const message = document.getElementById("formMessage");

    // Return shoppers to the product they were viewing before login.
    function getReturnUrl() {
        const params = new URLSearchParams(window.location.search);
        const requested = params.get("returnTo") || sessionStorage.getItem("steporaReturnAfterLogin");
        if (requested && requested.startsWith("/") && !requested.startsWith("//")) {
            return requested;
        }
        if (requested && !requested.includes("://") && !requested.startsWith("//")) {
            return requested;
        }
        return "../index.html";
    }

    function continueAfterLogin() {
        const destination = getReturnUrl();
        sessionStorage.removeItem("steporaReturnAfterLogin");
        window.location.href = destination;
    }

    if (localStorage.getItem(SESSION_KEY)) {
        continueAfterLogin();
        return;
    }

    function getUsers() {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    }

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "form-message " + type;
    }

    function clearMessage() {
        message.textContent = "";
        message.className = "form-message";
    }

    // Password hash for this frontend demo.
    async function hashPassword(password) {
        if (!window.crypto || !window.crypto.subtle) {
            throw new Error("Secure password processing is unavailable. Please open STEPORA using XAMPP localhost.");
        }

        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest("SHA-256", data);

        return Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }

    function showLogin() {
        loginForm.hidden = false;
        registerForm.hidden = true;

        loginTab.classList.add("active");
        registerTab.classList.remove("active");

        clearMessage();
    }

    function showRegister() {
        loginForm.hidden = true;
        registerForm.hidden = false;

        loginTab.classList.remove("active");
        registerTab.classList.add("active");

        clearMessage();
    }

    loginTab.addEventListener("click", showLogin);
    registerTab.addEventListener("click", showRegister);

    document.getElementById("showRegister")
        .addEventListener("click", showRegister);

    document.getElementById("showLogin")
        .addEventListener("click", showLogin);

    // =====================================
    // REGISTER NEW USER
    // =====================================

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();
        clearMessage();

        const name = document.getElementById("registerName")
            .value.trim();

        const email = document.getElementById("registerEmail")
            .value.trim().toLowerCase();

        const phone = document.getElementById("registerPhone")
            .value.trim();

        const password = document.getElementById("registerPassword")
            .value;

        const confirmPassword = document.getElementById("confirmPassword")
            .value;

        if (password.length < 8) {
            showMessage("Password must contain at least 8 characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Passwords do not match. Please try again.", "error");
            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            showMessage("Please enter a valid 10-digit mobile number.", "error");
            return;
        }

        const users = getUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showMessage("This email is already registered. Please login.", "error");
            return;
        }

        try {
            const passwordHash = await hashPassword(password);

            const newUser = {
                id: "USER" + Date.now(),
                name: name,
                email: email,
                phone: phone,
                passwordHash: passwordHash,
                createdAt: new Date().toISOString()
            };

            users.push(newUser);

            localStorage.setItem(USERS_KEY, JSON.stringify(users));

            // Sign in the newly registered user.
            localStorage.setItem(SESSION_KEY, JSON.stringify({
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone
            }));

            showMessage("Account created successfully!", "success");

            setTimeout(continueAfterLogin, 700);

        } catch (error) {
            showMessage(error.message || "Something went wrong. Please try again.", "error");
        }

    });

    // =====================================
    // LOGIN EXISTING USER
    // =====================================

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();
        clearMessage();

        const email = document.getElementById("loginEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("loginPassword")
            .value;

        const users = getUsers();

        const user = users.find(item => item.email === email);

        if (!user) {
            showMessage("Account not found. Please create an account first.", "error");
            return;
        }

        try {
            const passwordHash = await hashPassword(password);

            if (passwordHash !== user.passwordHash) {
                showMessage("Incorrect password. Please try again.", "error");
                return;
            }

            // Save logged-in user session.
            localStorage.setItem(SESSION_KEY, JSON.stringify({
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone
            }));

            showMessage("Login successful! Welcome to STEPORA.", "success");

            setTimeout(continueAfterLogin, 700);

        } catch (error) {
            showMessage(error.message || "Unable to login. Please try again.", "error");
        }

    });

});
